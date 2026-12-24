// The "Master one skill in 2027" offer. The server is the only place that
// decides the price, so the offer ends on its own without a new release.
const PROMO_COLLECTION = 'master-2027';
const PROMO_PRICE_NGN = 10000;
const REGULAR_PRICE_NGN = 15000;
// The last moment of 31 January 2027 in Lagos (UTC+1).
const PROMO_ENDS_AT = '2027-01-31T23:59:59.999+01:00';

function promoIsActive(now = new Date()) {
  return now.getTime() <= new Date(PROMO_ENDS_AT).getTime();
}

function promoPriceNGN(now = new Date()) {
  return promoIsActive(now) ? PROMO_PRICE_NGN : REGULAR_PRICE_NGN;
}

module.exports = {
  PROMO_COLLECTION, PROMO_PRICE_NGN, REGULAR_PRICE_NGN, PROMO_ENDS_AT, promoIsActive, promoPriceNGN,
};
