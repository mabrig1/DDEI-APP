const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const AffiliateClick = require('../models/AffiliateClick');
const AffiliateCommission = require('../models/AffiliateCommission');
const SalaryPayment = require('../models/SalaryPayment');
const User = require('../models/User');
const { sendApplicationReceipt, sendCustomEmail } = require('../utils/mailer');
const { trackingView } = require('../utils/applicationTracking');
const { FIELD_TERMS, fieldRecords } = require('../utils/fieldMarketers');
const { cleanText } = require('../utils/validation');
const {
  COMMISSION_TERMS,
  PRODUCTS,
  commissionRateFor,
  createReferralCode,
  creditSale,
  hashEmail,
  readyToPay,
  referralLink,
  validateAffiliatePayload,
  validatePartnerSale,
  validatePayoutDetails,
} = require('../utils/affiliates');

const SITE_URL = 'https://ddei.online';
const ADMIN_STATUSES = ['approved', 'rejected', 'suspended'];

const NO_SALES = { sales: 0, owedNGN: 0, readyNGN: 0, paidNGN: 0 };

/** owedNGN is everything unpaid; readyNGN is the part past its holding period. */
async function commissionTotals(match) {
  const held = { $gt: ['$payableAt', new Date()] };
  const rows = await AffiliateCommission.aggregate([
    { $match: match },
    { $group: { _id: { affiliate: '$affiliate', status: '$status', held }, amount: { $sum: '$commissionNGN' }, sales: { $sum: 1 } } },
  ]);
  const totals = new Map();
  for (const row of rows) {
    const key = String(row._id.affiliate);
    const entry = totals.get(key) || { ...NO_SALES };
    if (row._id.status !== 'void') entry.sales += row.sales;
    if (row._id.status === 'owed') entry.owedNGN += row.amount;
    if (row._id.status === 'owed' && !row._id.held) entry.readyNGN += row.amount;
    if (row._id.status === 'paid') entry.paidNGN += row.amount;
    totals.set(key, entry);
  }
  return totals;
}

/** One link per product, with its own visits and sales. */
async function productLinks(affiliate) {
  const bySource = (model, match) => model.aggregate([{ $match: match }, { $group: { _id: { $ifNull: ['$source', 'DDEI'] }, count: { $sum: 1 } } }]);
  const [visits, sales] = await Promise.all([
    bySource(AffiliateClick, { affiliate: affiliate._id }),
    bySource(AffiliateCommission, { affiliate: affiliate._id, status: { $ne: 'void' } }),
  ]);
  const count = (rows, source) => rows.find((row) => row._id === source)?.count || 0;
  return Object.entries(PRODUCTS).map(([source, { name, message }]) => {
    const url = referralLink(source, affiliate.referralCode);
    return {
      source,
      name,
      url,
      shareText: `${message} ${url}\n\n(I earn a commission if you buy through my link.)`,
      visits: count(visits, source),
      sales: count(sales, source),
    };
  });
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
    payableAt: row.payableAt,
    paidOutAt: row.paidOutAt,
    payoutReference: row.payoutReference,
    voidReason: row.voidReason,
  };
}

function terms(req, res) {
  res.json({ terms: COMMISSION_TERMS, fieldTerms: FIELD_TERMS });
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
  const affiliate = existing
    ? await existing.set({ ...details, status: 'pending' }).save()
    : await Affiliate.create({ ...details, user: user._id });
  const tracking = trackingView('affiliate', affiliate);
  const [receipt] = await Promise.all([
    sendApplicationReceipt(affiliate.email, tracking),
    process.env.ADMIN_NOTIFY_EMAIL && sendCustomEmail(
      process.env.ADMIN_NOTIFY_EMAIL,
      'New affiliate application',
      `${affiliate.fullName} (${affiliate.location}) applied to be an affiliate. Reference: ${tracking.reference}.\n\nPhone: ${affiliate.phone}\n\nPlan: ${affiliate.promotionPlan}\n\nReview it in the DDEI admin dashboard or in AgentOS.`
    ),
  ]);
  res.status(201).json({ message: 'Application received.', tracking, emailSent: receipt.ok });
}

async function myAffiliate(req, res) {
  const affiliate = await Affiliate.findOne({ user: req.userId });
  if (!affiliate) return res.json({ affiliate: null, terms: COMMISSION_TERMS });
  const approved = affiliate.status === 'approved';
  const [totals, links, commissions, ratePercent, field] = await Promise.all([
    commissionTotals({ affiliate: affiliate._id }),
    approved ? productLinks(affiliate) : [],
    AffiliateCommission.find({ affiliate: affiliate._id }).sort({ soldAt: -1 }).limit(50),
    commissionRateFor(affiliate._id, new Date()),
    fieldRecords([affiliate]),
  ]);
  res.json({
    affiliate: {
      fullName: affiliate.fullName,
      status: affiliate.status,
      appliedAt: affiliate.createdAt,
      tracking: trackingView('affiliate', affiliate),
      referralCode: approved ? affiliate.referralCode : null,
      links,
      ratePercent,
      // Only the last digits go back to the browser.
      payout: affiliate.payout?.accountNumber
        ? { bankName: affiliate.payout.bankName, accountEnding: affiliate.payout.accountNumber.slice(-4) }
        : null,
      ...(totals.get(String(affiliate._id)) || NO_SALES),
    },
    commissions: commissions.map(commissionView),
    field: field.get(String(affiliate._id)) || null,
    terms: COMMISSION_TERMS,
    fieldTerms: FIELD_TERMS,
  });
}

/** Asks for the password again, so an open session alone cannot redirect a payout. */
async function savePayoutDetails(req, res) {
  const validated = validatePayoutDetails(req.body);
  if (validated.error) return res.status(400).json({ message: validated.error });
  const [affiliate, user] = await Promise.all([Affiliate.findOne({ user: req.userId, status: 'approved' }), User.findById(req.userId)]);
  if (!affiliate || !user) return res.status(404).json({ message: 'Only approved affiliates can add payment details.' });
  if (typeof req.body.password !== 'string' || !(await user.comparePassword(req.body.password))) {
    return res.status(403).json({ message: 'That password is not correct.' });
  }
  affiliate.payout = { ...validated.data, updatedAt: new Date() };
  await affiliate.save();
  await sendCustomEmail(
    affiliate.email,
    'Your DDEI payment details changed',
    `Hello ${affiliate.fullName},\n\nWe will now pay you at ${affiliate.payout.bankName}, account ending ${affiliate.payout.accountNumber.slice(-4)}.\n\nIf you did not make this change, message us on WhatsApp 07065342818 straight away and change your password.`
  );
  res.json({ payout: { bankName: affiliate.payout.bankName, accountEnding: affiliate.payout.accountNumber.slice(-4) } });
}

/** HostRx's server reports a paid order that carried a DDEI referral code. */
async function recordHostrxSale(req, res) {
  const secret = process.env.HOSTRX_SALES_SECRET || '';
  const digest = (value) => crypto.createHash('sha256').update(value).digest();
  if (secret.length < 32 || !crypto.timingSafeEqual(digest(String(req.headers.authorization || '')), digest(`Bearer ${secret}`))) {
    return res.status(401).json({ message: 'Unauthorized.' });
  }
  const { data, error } = validatePartnerSale(req.body);
  if (error) return res.status(400).json({ message: error });
  const { buyerEmailHash, ...sale } = data;
  const result = await creditSale({
    ...sale,
    source: 'HOSTRX',
    isOwnPurchase: (affiliate) => buyerEmailHash === hashEmail(affiliate.email),
  });
  res.json({ result });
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
      const source = req.body.product === 'HOSTRX' ? 'HOSTRX' : 'DDEI';
      await AffiliateClick.updateOne(key, { $setOnInsert: { ...key, source } }, { upsert: true });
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
  const field = await fieldRecords(affiliates);
  res.json({
    fieldTerms: FIELD_TERMS,
    affiliates: affiliates.map((affiliate) => ({
      ...affiliate,
      ...(totals.get(String(affiliate._id)) || NO_SALES),
      field: field.get(String(affiliate._id)) || null,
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
      ? `Hello ${affiliate.fullName},\n\nYour DDEI affiliate application is approved.\n\nYour code: ${affiliate.referralCode}\nFor DDEI courses: ${referralLink('DDEI', affiliate.referralCode)}\nFor HostRx online shops: ${referralLink('HOSTRX', affiliate.referralCode)}\n\nTrack your referrals and add your payment details at ${SITE_URL}/affiliates using the account you applied with. Commission is paid only on confirmed sales. It is not a salary and earnings are not guaranteed.`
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
  const affiliate = await Affiliate.findById(req.params.id);
  if (!affiliate) return res.status(404).json({ message: 'Affiliate not found.' });
  const owed = await AffiliateCommission.find({ affiliate: affiliate._id, ...readyToPay() }).select('commissionNGN');
  const readyNGN = owed.reduce((sum, row) => sum + row.commissionNGN, 0);
  if (!owed.length) return res.status(409).json({ message: 'Nothing is ready to pay to this affiliate yet.' });
  // A sale can land between opening the page and recording the transfer. Only
  // settle the exact amount that was sent.
  if (Number(req.body.amountNGN) !== readyNGN) {
    return res.status(409).json({ message: `The amount ready to pay is now ₦${readyNGN.toLocaleString('en-NG')}. Refresh and check before recording the payout.` });
  }
  const result = await AffiliateCommission.updateMany(
    { _id: { $in: owed.map((row) => row._id) }, status: 'owed' },
    { $set: { status: 'paid', payoutReference, paidOutAt: new Date() } }
  );
  const emailSent = (await sendCustomEmail(
    affiliate.email,
    'Your commission has been paid',
    `Hello ${affiliate.fullName},\n\nWe have sent ₦${readyNGN.toLocaleString('en-NG')} in commission by bank transfer. Reference: ${payoutReference}.\n\nSee the sales it covers at ${SITE_URL}/affiliates.`
  )).ok;
  res.json({ settledSales: result.modifiedCount, amountNGN: readyNGN, emailSent });
}

/** Start or end someone's time as a field marketer. Commission is not affected. */
async function setFieldRole(req, res) {
  if (typeof req.body.active !== 'boolean') return res.status(400).json({ message: 'Say whether to start or end the role.' });
  const affiliate = await Affiliate.findById(req.params.id);
  if (!affiliate) return res.status(404).json({ message: 'Affiliate not found.' });
  const isActive = Boolean(affiliate.fieldStartedAt && !affiliate.fieldEndedAt);
  if (req.body.active === isActive) return res.status(409).json({ message: isActive ? 'Already a field marketer.' : 'Not a field marketer.' });

  if (req.body.active) {
    if (affiliate.status !== 'approved') return res.status(409).json({ message: 'Approve this affiliate first.' });
    // Starting again resets the dates used to work out earlier months.
    const earlier = (await fieldRecords([affiliate])).get(String(affiliate._id));
    if (earlier?.salaries.some((salary) => salary.status === 'due')) {
      return res.status(409).json({ message: 'Pay the salary still due from the earlier period first.' });
    }
    affiliate.fieldStartedAt = new Date();
    affiliate.fieldEndedAt = null;
  } else {
    affiliate.fieldEndedAt = new Date();
  }
  await affiliate.save();

  const naira = (value) => `₦${value.toLocaleString('en-NG')}`;
  const message = req.body.active
    ? `Hello ${affiliate.fullName},\n\nYou are now a HostRx field marketer.\n\nWe expect you to close ${FIELD_TERMS.minimumSales} to ${FIELD_TERMS.salesForSalary} sales of ${naira(FIELD_TERMS.minimumSaleNGN)} or more every month. In a month with ${FIELD_TERMS.salesForSalary} or more, you earn a salary of ${naira(FIELD_TERMS.salaryNGN)} on top of your commission. In a month with fewer, you earn commission only.\n\nYour link: ${referralLink('HOSTRX', affiliate.referralCode)}\nFollow your sales at ${SITE_URL}/affiliates.`
    : `Hello ${affiliate.fullName},\n\nYour time as a HostRx field marketer has ended. You will still receive any salary and commission you have already earned.${affiliate.status === 'approved' ? ' You can keep earning commission as an affiliate.' : ''}`;
  const emailSent = (await sendCustomEmail(affiliate.email, 'Your HostRx field marketer role', message)).ok;
  res.json({ emailSent });
}

/** Record a month's salary already sent by bank transfer. This moves no money. */
async function recordSalary(req, res) {
  const payoutReference = cleanText(req.body.payoutReference, 160);
  if (!payoutReference) return res.status(400).json({ message: 'Enter the bank transfer reference.' });
  const affiliate = await Affiliate.findById(req.params.id);
  if (!affiliate) return res.status(404).json({ message: 'Affiliate not found.' });
  const record = (await fieldRecords([affiliate])).get(String(affiliate._id));
  const salary = record?.salaries.find((row) => row.month === req.body.month && row.status === 'due');
  if (!salary) return res.status(409).json({ message: 'No salary is due for that month. Refresh and check.' });
  try {
    await SalaryPayment.create({ affiliate: affiliate._id, month: salary.month, sales: salary.sales, amountNGN: salary.amountNGN, payoutReference });
  } catch (err) {
    if (err.code !== 11000) throw err;
    return res.status(409).json({ message: 'That month is already recorded as paid.' });
  }
  const emailSent = (await sendCustomEmail(
    affiliate.email,
    'Your salary has been paid',
    `Hello ${affiliate.fullName},\n\nWe have sent your ₦${salary.amountNGN.toLocaleString('en-NG')} salary for ${salary.month} by bank transfer. Reference: ${payoutReference}.\n\nCommission is paid separately.`
  )).ok;
  res.json({ emailSent });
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
  commissionTotals,
  listAffiliateCommissions,
  listAffiliates,
  myAffiliate,
  recordHostrxSale,
  recordPayout,
  recordSalary,
  savePayoutDetails,
  setFieldRole,
  terms,
  trackClick,
  updateAffiliate,
  voidCommission,
};
