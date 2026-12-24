const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const AffiliateCommission = require('../models/AffiliateCommission');
const { cleanText } = require('./validation');

// Same single-level terms as the existing Mabrig promoter programme: 15%, or
// 20% on sales made in the month after one with 10 or more referred sales.
const COMMISSION_TERMS = {
  version: '2026-12',
  standardRatePercent: 15,
  bonusRatePercent: 20,
  bonusThreshold: 10,
};

const CODE_PREFIX = 'DDEI-';
const LAGOS_OFFSET_MS = 60 * 60 * 1000; // UTC+1 all year, no daylight saving

function createReferralCode() {
  return `${CODE_PREFIX}${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

/** The calendar month before the one containing `date`, in Nigerian time. */
function previousMonthRange(date) {
  const local = new Date(date.getTime() + LAGOS_OFFSET_MS);
  const monthStart = (offset) => new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + offset, 1) - LAGOS_OFFSET_MS);
  return { start: monthStart(-1), end: monthStart(0) };
}

async function commissionRateFor(affiliateId, soldAt) {
  const { start, end } = previousMonthRange(soldAt);
  const sales = await AffiliateCommission.countDocuments({
    affiliate: affiliateId,
    status: { $ne: 'void' },
    soldAt: { $gte: start, $lt: end },
  });
  return sales >= COMMISSION_TERMS.bonusThreshold
    ? COMMISSION_TERMS.bonusRatePercent
    : COMMISSION_TERMS.standardRatePercent;
}

/**
 * Credit a confirmed, commissionable sale to a DDEI affiliate.
 *
 * Returns true when the code is one DDEI issues, whether or not commission was
 * due, and false when it belongs to the external promoter service. Safe to call
 * repeatedly for the same payment.
 */
async function recordAffiliateSale(subscription, product) {
  const referralCode = String(subscription.referralCode || '');
  if (!referralCode.startsWith(CODE_PREFIX)) return false;

  const affiliate = await Affiliate.findOne({ referralCode, status: 'approved' });
  if (!affiliate) return true;
  // Affiliates do not earn on their own purchases.
  if (String(subscription.user || '') === String(affiliate.user) || subscription.customerEmail === affiliate.email) return true;

  const paidAt = new Date(subscription.paystackData?.paidAt || Date.now());
  const soldAt = Number.isNaN(paidAt.getTime()) ? new Date() : paidAt;
  const saleAmountNGN = Number(subscription.amount || 0);
  const ratePercent = await commissionRateFor(affiliate._id, soldAt);
  try {
    await AffiliateCommission.create({
      affiliate: affiliate._id,
      referralCode,
      paymentReference: subscription.reference,
      product,
      saleAmountNGN,
      ratePercent,
      commissionNGN: Math.round((saleAmountNGN * ratePercent) / 100),
      soldAt,
    });
  } catch (err) {
    if (err.code !== 11000) throw err; // already credited
  }
  return true;
}

function validateAffiliatePayload(body = {}) {
  const data = {
    fullName: cleanText(body.fullName, 120),
    phone: cleanText(body.phone, 40),
    location: cleanText(body.location, 120),
    background: cleanText(body.background, 32),
    institution: cleanText(body.institution, 180),
    promotionPlan: cleanText(body.promotionPlan, 2000),
  };
  if (!data.fullName || !data.phone || !data.location) return { error: 'Complete every required field before submitting.' };
  if (!/^[+\d][\d\s()-]{6,39}$/.test(data.phone)) return { error: 'Enter a valid phone or WhatsApp number.' };
  if (!Affiliate.AFFILIATE_BACKGROUNDS.includes(data.background)) return { error: 'Choose your education background.' };
  if (data.promotionPlan.length < 30) return { error: 'Describe how you will promote DDEI in at least 30 characters.' };
  if (body.isAdult !== true) return { error: 'You must be 18 or older to join.' };
  if (body.acceptTerms !== true) return { error: 'Read and accept the affiliate terms to continue.' };
  return { data };
}

module.exports = {
  CODE_PREFIX,
  COMMISSION_TERMS,
  commissionRateFor,
  createReferralCode,
  previousMonthRange,
  recordAffiliateSale,
  validateAffiliatePayload,
};
