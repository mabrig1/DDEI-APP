const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const AffiliateClick = require('../models/AffiliateClick');
const AffiliateCommission = require('../models/AffiliateCommission');
const Opportunity = require('../models/Opportunity');
const RecruitmentApplication = require('../models/RecruitmentApplication');
const Subscription = require('../models/Subscription');
const { placementCounts } = require('./partnerController');
const { commissionTotals } = require('./affiliateController');
const { FIELD_TERMS, fieldRecords, monthOf } = require('../utils/fieldMarketers');
const { COMMISSION_TERMS } = require('../utils/affiliates');

const DAY_MS = 24 * 60 * 60 * 1000;
const OPEN_APPLICATIONS = ['submitted', 'reviewing', 'shortlisted', 'interview'];
const LIST_LIMIT = 100;

/** Only AgentOS's server holds this secret. Until one is set, the connection stays closed. */
function requireAgentos(req, res, next) {
  const secret = process.env.AGENTOS_SECRET || '';
  const digest = (value) => crypto.createHash('sha256').update(value).digest();
  if (secret.length < 32 || !crypto.timingSafeEqual(digest(String(req.headers.authorization || '')), digest(`Bearer ${secret}`))) {
    return res.status(401).json({ message: 'Unauthorized.' });
  }
  next();
}

async function countByStatus(model) {
  const rows = await model.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  return Object.fromEntries(rows.map((row) => [row._id, row.count]));
}

/**
 * Everything the AgentOS control room shows. Bank details, email addresses,
 * admin notes and course records are left out: they stay in the DDEI admin.
 */
async function programme(req, res) {
  const now = new Date();
  const month = monthOf(now);
  const monthStart = new Date(`${month}-01T00:00:00+01:00`);
  const [
    affiliates, totals, affiliateCounts, visitsThisMonth, monthSales, courseSales,
    applicationCounts, applications, openVacancies, placements,
  ] = await Promise.all([
    Affiliate.find().select('-payout -email -adminNotes').sort({ createdAt: -1 }).lean(),
    commissionTotals({}),
    countByStatus(Affiliate),
    AffiliateClick.countDocuments({ day: { $gte: `${month}-01` } }),
    AffiliateCommission.aggregate([
      { $match: { status: { $ne: 'void' }, soldAt: { $gte: monthStart } } },
      { $group: { _id: { $ifNull: ['$source', 'DDEI'] }, sales: { $sum: 1 }, amountNGN: { $sum: '$saleAmountNGN' } } },
    ]),
    Subscription.aggregate([
      { $match: { status: 'success', amount: { $gt: 0 }, plan: { $not: /^sponsor-/ }, createdAt: { $gte: monthStart } } },
      { $group: { _id: null, sales: { $sum: 1 }, amountNGN: { $sum: '$amount' } } },
    ]),
    countByStatus(RecruitmentApplication),
    RecruitmentApplication.find({ status: { $in: OPEN_APPLICATIONS } })
      .select('fullName phone location educationLevel institution role skills availability workPreference portfolioUrl motivation status createdAt')
      .sort({ createdAt: 1 })
      .limit(LIST_LIMIT)
      .lean(),
    Opportunity.countDocuments({ status: 'published', closesAt: { $gt: now } }),
    placementCounts(),
  ]);
  const field = await fieldRecords(affiliates, now);

  const recordOf = (affiliate) => field.get(String(affiliate._id));
  const salesOf = (affiliate) => totals.get(String(affiliate._id))?.sales || 0;
  const sum = (key) => [...totals.values()].reduce((total, row) => total + row[key], 0);
  const referred = (source) => {
    const row = monthSales.find((item) => item._id === source);
    return { sales: row?.sales || 0, amountNGN: row?.amountNGN || 0 };
  };
  const person = ({ _id, fullName, phone, location }) => ({ id: String(_id), fullName, phone, location });
  const approved = affiliates.filter((affiliate) => affiliate.status === 'approved');

  res.json({
    generatedAt: now.toISOString(),
    month,
    terms: { ...COMMISSION_TERMS, ...FIELD_TERMS },
    sales: {
      // Every paid DDEI order this month, then the part that came through
      // affiliates. HostRx only reports orders that carried an affiliate code.
      ddeiAll: { sales: courseSales[0]?.sales || 0, amountNGN: courseSales[0]?.amountNGN || 0 },
      ddeiReferred: referred('DDEI'),
      hostrxReferred: referred('HOSTRX'),
    },
    affiliates: {
      counts: affiliateCounts,
      visitsThisMonth,
      owedNGN: sum('owedNGN'),
      readyNGN: sum('readyNGN'),
      paidNGN: sum('paidNGN'),
      // Oldest first: they have waited longest.
      pending: affiliates
        .filter((affiliate) => affiliate.status === 'pending')
        .reverse()
        .slice(0, LIST_LIMIT)
        .map((affiliate) => ({
          ...person(affiliate),
          background: affiliate.background,
          institution: affiliate.institution,
          promotionPlan: affiliate.promotionPlan,
          wantsFieldRole: affiliate.wantsFieldRole,
          appliedAt: affiliate.createdAt,
        })),
      // Approved over 30 days ago and still without a sale: worth a call.
      quiet: approved
        .filter((affiliate) => affiliate.approvedAt && now - affiliate.approvedAt > 30 * DAY_MS && !salesOf(affiliate))
        .slice(0, LIST_LIMIT)
        .map(person),
      fieldCandidates: approved
        .filter((affiliate) => affiliate.wantsFieldRole && !affiliate.fieldStartedAt)
        .slice(0, LIST_LIMIT)
        .map((affiliate) => ({ ...person(affiliate), sales: salesOf(affiliate) })),
    },
    fieldMarketers: affiliates
      .filter((affiliate) => recordOf(affiliate)?.active)
      .map((affiliate) => ({ ...person(affiliate), salesThisMonth: recordOf(affiliate).salesThisMonth })),
    salariesDue: affiliates.flatMap((affiliate) => (recordOf(affiliate)?.salaries || [])
      .filter((salary) => salary.status === 'due')
      .map(({ month: earnedIn, sales, amountNGN }) => ({ fullName: affiliate.fullName, month: earnedIn, sales, amountNGN }))),
    recruitment: {
      counts: applicationCounts,
      open: applications.map(({ _id, createdAt, ...application }) => ({ id: String(_id), appliedAt: createdAt, ...application })),
    },
    openVacancies,
    // People with a confirmed job, contract or traineeship. Affiliates are never counted here.
    placements,
  });
}

/**
 * Reuse an administrator action with only the fields AgentOS may change, and
 * answer without the full record.
 */
const limited = (handler, fields) => (req, res) => {
  const body = req.body || {};
  req.body = Object.fromEntries(fields.filter((field) => body[field] !== undefined).map((field) => [field, body[field]]));
  const send = res.json.bind(res);
  res.json = (result) => send(res.statusCode < 400 ? { ok: true, emailSent: result?.emailSent ?? null } : result);
  return handler(req, res);
};

module.exports = { limited, programme, requireAgentos };
