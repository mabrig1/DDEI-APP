const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const AffiliateCommission = require('../models/AffiliateCommission');
const { cleanText } = require('./validation');

// One rate for every affiliate and every sale. Each sale keeps the rate it was
// credited at, so a later change never alters commission already earned.
const COMMISSION_TERMS = {
  version: '2026-12-31',
  standardRatePercent: 10,
  // Sales are held this long before they can be paid out, so refunds come first.
  holdDays: 14,
};

// What affiliates can promote. The same code works on every site.
const PRODUCTS = {
  DDEI: {
    name: 'DDEI courses',
    url: 'https://ddei.online/',
    message: 'Learn a digital skill online with Destiny Skills Bridge. See the courses here:',
  },
  HOSTRX: {
    name: 'HostRx online shops',
    url: 'https://hostrx.online/',
    message: 'Do you sell something? HostRx can put your shop online and send the orders to your WhatsApp. See how it works and the prices here:',
  },
};

const CODE_PREFIX = 'DDEI-';
const LAGOS_OFFSET_MS = 60 * 60 * 1000; // UTC+1 all year, no daylight saving

const DAY_MS = 24 * 60 * 60 * 1000;

const referralLink = (source, code) => `${PRODUCTS[source].url}?ref=${code}`;
const hashEmail = (email) => crypto.createHash('sha256').update(String(email || '').trim().toLowerCase()).digest('hex');

/** Matches commission that is owed and past its holding period. */
const readyToPay = (now = new Date()) => ({ status: 'owed', $or: [{ payableAt: null }, { payableAt: { $lte: now } }] });

function createReferralCode() {
  return `${CODE_PREFIX}${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

/** The calendar month before the one containing `date`, in Nigerian time. */
function previousMonthRange(date) {
  const local = new Date(date.getTime() + LAGOS_OFFSET_MS);
  const monthStart = (offset) => new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + offset, 1) - LAGOS_OFFSET_MS);
  return { start: monthStart(-1), end: monthStart(0) };
}

/**
 * Credit one confirmed sale. Safe to call repeatedly for the same reference.
 * Returns 'credited', 'own-purchase' or 'not-active' (unknown or suspended code).
 */
async function creditSale({ referralCode, reference, source, product, saleAmountNGN, soldAt, isOwnPurchase }) {
  const affiliate = await Affiliate.findOne({ referralCode, status: 'approved' });
  if (!affiliate) return 'not-active';
  // Affiliates do not earn on their own purchases.
  if (isOwnPurchase(affiliate)) return 'own-purchase';

  const ratePercent = COMMISSION_TERMS.standardRatePercent;
  try {
    await AffiliateCommission.create({
      affiliate: affiliate._id,
      referralCode,
      paymentReference: reference,
      source,
      product,
      saleAmountNGN,
      ratePercent,
      commissionNGN: Math.round((saleAmountNGN * ratePercent) / 100),
      soldAt,
      payableAt: new Date(soldAt.getTime() + COMMISSION_TERMS.holdDays * DAY_MS),
    });
  } catch (err) {
    if (err.code !== 11000) throw err; // already credited
  }
  return 'credited';
}

/**
 * Credit a confirmed, commissionable DDEI payment to a DDEI affiliate.
 *
 * Returns true when the code is one DDEI issues, whether or not commission was
 * due, and false when it belongs to the external promoter service.
 */
async function recordAffiliateSale(subscription, product) {
  const referralCode = String(subscription.referralCode || '');
  if (!referralCode.startsWith(CODE_PREFIX)) return false;

  const paidAt = new Date(subscription.paystackData?.paidAt || Date.now());
  await creditSale({
    referralCode,
    reference: subscription.reference,
    source: 'DDEI',
    product,
    saleAmountNGN: Number(subscription.amount || 0),
    soldAt: Number.isNaN(paidAt.getTime()) ? new Date() : paidAt,
    isOwnPurchase: (affiliate) => String(subscription.user || '') === String(affiliate.user) || subscription.customerEmail === affiliate.email,
  });
  return true;
}

/**
 * Cancel commission on a fully refunded sale, unless it was already paid out.
 * A part refund is left for an administrator to judge.
 */
async function cancelRefundedSale(reference, refundedNGN) {
  await AffiliateCommission.updateOne(
    { paymentReference: reference, status: 'owed', saleAmountNGN: { $lte: refundedNGN } },
    { $set: { status: 'void', voidReason: 'The sale was refunded.' } }
  );
}

/** Check a paid order reported by the HostRx server. */
function validatePartnerSale(body = {}) {
  const soldAt = new Date(body.soldAt);
  const data = {
    referralCode: cleanText(body.referralCode, 64).toUpperCase(),
    reference: cleanText(body.reference, 80),
    product: cleanText(body.product, 160),
    saleAmountNGN: body.amountNGN,
    soldAt,
    buyerEmailHash: cleanText(body.buyerEmailHash, 64),
  };
  const valid = data.referralCode.startsWith(CODE_PREFIX)
    && /^hostrx-[a-f0-9-]{36}$/.test(data.reference)
    && data.product
    && Number.isSafeInteger(data.saleAmountNGN) && data.saleAmountNGN > 0 && data.saleAmountNGN <= 20000000
    && !Number.isNaN(soldAt.getTime()) && soldAt.getTime() <= Date.now() + DAY_MS
    && /^[a-f0-9]{64}$/.test(data.buyerEmailHash);
  return valid ? { data } : { error: 'Invalid sale.' };
}

function validatePayoutDetails(body = {}) {
  const data = {
    bankName: cleanText(body.bankName, 80),
    accountName: cleanText(body.accountName, 120),
    accountNumber: cleanText(body.accountNumber, 20).replace(/[\s-]/g, ''),
  };
  if (!data.bankName || !data.accountName) return { error: 'Enter your bank and the name on the account.' };
  if (!/^\d{10}$/.test(data.accountNumber)) return { error: 'Enter your 10-digit account number.' };
  return { data };
}

function validateAffiliatePayload(body = {}) {
  const data = {
    fullName: cleanText(body.fullName, 120),
    phone: cleanText(body.phone, 40),
    location: cleanText(body.location, 120),
    background: cleanText(body.background, 32),
    institution: cleanText(body.institution, 180),
    promotionPlan: cleanText(body.promotionPlan, 2000),
    wantsFieldRole: body.wantsFieldRole === true,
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
  PRODUCTS,
  cancelRefundedSale,
  createReferralCode,
  creditSale,
  hashEmail,
  previousMonthRange,
  readyToPay,
  recordAffiliateSale,
  referralLink,
  validateAffiliatePayload,
  validatePartnerSale,
  validatePayoutDetails,
};
