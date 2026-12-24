const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const AffiliateClick = require('../models/AffiliateClick');
const AffiliateCommission = require('../models/AffiliateCommission');
const User = require('../models/User');
const { sendCustomEmail } = require('../utils/mailer');
const { cleanText } = require('../utils/validation');
const {
  COMMISSION_TERMS,
  commissionRateFor,
  createReferralCode,
  validateAffiliatePayload,
} = require('../utils/affiliates');

const SITE_URL = 'https://ddei.online';
const ADMIN_STATUSES = ['approved', 'rejected', 'suspended'];

async function commissionTotals(match) {
  const rows = await AffiliateCommission.aggregate([
    { $match: match },
    { $group: { _id: { affiliate: '$affiliate', status: '$status' }, amount: { $sum: '$commissionNGN' }, sales: { $sum: 1 } } },
  ]);
  const totals = new Map();
  for (const row of rows) {
    const key = String(row._id.affiliate);
    const entry = totals.get(key) || { sales: 0, owedNGN: 0, paidNGN: 0 };
    if (row._id.status !== 'void') entry.sales += row.sales;
    if (row._id.status === 'owed') entry.owedNGN = row.amount;
    if (row._id.status === 'paid') entry.paidNGN = row.amount;
    totals.set(key, entry);
  }
  return totals;
}

function commissionView(row) {
  return {
    id: row._id,
    product: row.product,
    saleAmountNGN: row.saleAmountNGN,
    ratePercent: row.ratePercent,
    commissionNGN: row.commissionNGN,
    soldAt: row.soldAt,
    status: row.status,
    paidOutAt: row.paidOutAt,
    payoutReference: row.payoutReference,
    voidReason: row.voidReason,
  };
}

function terms(req, res) {
  res.json({ terms: COMMISSION_TERMS });
}

async function apply(req, res) {
  const validated = validateAffiliatePayload(req.body);
  if (validated.error) return res.status(400).json({ message: validated.error });
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Your account was not found. Please log in again.' });

  const details = {
    ...validated.data,
    email: user.email,
    termsVersion: COMMISSION_TERMS.version,
    termsAcceptedAt: new Date(),
  };
  const existing = await Affiliate.findOne({ user: user._id });
  if (existing && existing.status !== 'rejected') {
    return res.status(409).json({ message: 'You already have an affiliate application on this account.' });
  }
  if (existing) await existing.set({ ...details, status: 'pending' }).save();
  else await Affiliate.create({ ...details, user: user._id });
  res.status(201).json({ message: 'Application received. We will review it and email you the decision.' });
}

async function myAffiliate(req, res) {
  const affiliate = await Affiliate.findOne({ user: req.userId });
  if (!affiliate) return res.json({ affiliate: null, terms: COMMISSION_TERMS });
  const [totals, visits, commissions, ratePercent] = await Promise.all([
    commissionTotals({ affiliate: affiliate._id }),
    AffiliateClick.countDocuments({ affiliate: affiliate._id }),
    AffiliateCommission.find({ affiliate: affiliate._id }).sort({ soldAt: -1 }).limit(50),
    commissionRateFor(affiliate._id, new Date()),
  ]);
  res.json({
    affiliate: {
      fullName: affiliate.fullName,
      status: affiliate.status,
      appliedAt: affiliate.createdAt,
      referralCode: affiliate.status === 'approved' ? affiliate.referralCode : null,
      referralUrl: affiliate.status === 'approved' ? `${SITE_URL}/?ref=${affiliate.referralCode}` : null,
      ratePercent,
      visits,
      ...(totals.get(String(affiliate._id)) || { sales: 0, owedNGN: 0, paidNGN: 0 }),
    },
    commissions: commissions.map(commissionView),
    terms: COMMISSION_TERMS,
  });
}

async function trackClick(req, res) {
  const referralCode = cleanText(req.body.referralCode, 64).toUpperCase();
  const sessionId = cleanText(req.body.sessionId, 128);
  const affiliate = referralCode && sessionId
    ? await Affiliate.findOne({ referralCode, status: 'approved' }).select('_id')
    : null;
  if (affiliate) {
    const key = {
      affiliate: affiliate._id,
      day: new Date().toISOString().slice(0, 10),
      sessionHash: crypto.createHash('sha256').update(sessionId).digest('hex'),
    };
    try {
      await AffiliateClick.updateOne(key, { $setOnInsert: key }, { upsert: true });
    } catch (err) {
      if (err.code !== 11000) throw err; // two tabs opened at once
    }
  }
  // Same answer for unknown codes, so the endpoint cannot be used to find valid ones.
  res.status(202).json({ received: true });
}

// ── Administrator ────────────────────────────────────────────────────────────

async function listAffiliates(req, res) {
  const [affiliates, totals] = await Promise.all([
    Affiliate.find().sort({ createdAt: -1 }).lean(),
    commissionTotals({}),
  ]);
  res.json({
    affiliates: affiliates.map((affiliate) => ({
      ...affiliate,
      ...(totals.get(String(affiliate._id)) || { sales: 0, owedNGN: 0, paidNGN: 0 }),
    })),
  });
}

async function updateAffiliate(req, res) {
  const affiliate = await Affiliate.findById(req.params.id);
  if (!affiliate) return res.status(404).json({ message: 'Affiliate not found.' });
  const { status } = req.body;
  if (status !== undefined && !ADMIN_STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid affiliate status.' });
  if (status === undefined && req.body.adminNotes === undefined) {
    return res.status(400).json({ message: 'Provide a status or adminNotes update.' });
  }

  if (req.body.adminNotes !== undefined) affiliate.adminNotes = cleanText(req.body.adminNotes, 5000);
  const decided = status !== undefined && status !== affiliate.status;
  if (decided) affiliate.status = status;
  if (affiliate.status === 'approved' && !affiliate.referralCode) {
    affiliate.referralCode = createReferralCode();
    affiliate.approvedAt = new Date();
  }
  await affiliate.save();

  let emailSent = null;
  if (decided && status !== 'suspended') {
    const message = status === 'approved'
      ? `Hello ${affiliate.fullName},\n\nYour DDEI affiliate application is approved.\n\nYour link: ${SITE_URL}/?ref=${affiliate.referralCode}\n\nTrack your referrals and commission at ${SITE_URL}/affiliates using the account you applied with. Commission is paid only on confirmed sales. It is not a salary and earnings are not guaranteed.`
      : `Hello ${affiliate.fullName},\n\nWe could not approve your DDEI affiliate application this time. You may update your details and apply again at ${SITE_URL}/affiliates.`;
    emailSent = (await sendCustomEmail(affiliate.email, 'Your DDEI affiliate application', message)).ok;
  }
  res.json({ affiliate, emailSent });
}

async function listAffiliateCommissions(req, res) {
  const commissions = await AffiliateCommission.find({ affiliate: req.params.id }).sort({ soldAt: -1 }).limit(500);
  res.json({ commissions: commissions.map((row) => ({ ...commissionView(row), paymentReference: row.paymentReference })) });
}

/** Record a bank transfer already made outside the app. This moves no money. */
async function recordPayout(req, res) {
  const payoutReference = cleanText(req.body.payoutReference, 160);
  if (!payoutReference) return res.status(400).json({ message: 'Enter the bank transfer reference.' });
  const owed = await AffiliateCommission.find({ affiliate: req.params.id, status: 'owed' }).select('commissionNGN');
  const owedNGN = owed.reduce((sum, row) => sum + row.commissionNGN, 0);
  if (!owed.length) return res.status(409).json({ message: 'Nothing is owed to this affiliate.' });
  // A sale can land between opening the page and recording the transfer. Only
  // settle the exact amount that was sent.
  if (Number(req.body.amountNGN) !== owedNGN) {
    return res.status(409).json({ message: `The amount owed is now ₦${owedNGN.toLocaleString('en-NG')}. Refresh and check before recording the payout.` });
  }
  const result = await AffiliateCommission.updateMany(
    { _id: { $in: owed.map((row) => row._id) }, status: 'owed' },
    { $set: { status: 'paid', payoutReference, paidOutAt: new Date() } }
  );
  res.json({ settledSales: result.modifiedCount, amountNGN: owedNGN });
}

async function voidCommission(req, res) {
  const voidReason = cleanText(req.body.reason, 500);
  if (!voidReason) return res.status(400).json({ message: 'Give the reason, for example a refund.' });
  const commission = await AffiliateCommission.findOneAndUpdate(
    { _id: req.params.id, status: 'owed' },
    { $set: { status: 'void', voidReason } },
    { returnDocument: 'after' }
  );
  if (!commission) return res.status(409).json({ message: 'Only commission that is still owed can be cancelled.' });
  res.json({ commission: commissionView(commission) });
}

module.exports = {
  apply,
  listAffiliateCommissions,
  listAffiliates,
  myAffiliate,
  recordPayout,
  terms,
  trackClick,
  updateAffiliate,
  voidCommission,
};
