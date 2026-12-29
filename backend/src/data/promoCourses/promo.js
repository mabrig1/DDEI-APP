// The "Master one skill in 2027" offer. The server is the only place that
// decides the price, so the offer ends on its own without a new release.
const PROMO_COLLECTION = 'master-2027';
const PROMO_PRICE_NGN = 10000;
const REGULAR_PRICE_NGN = 15000;
// The last moment of 31 January 2027 in Lagos (UTC+1).
const PROMO_ENDS_AT = '2027-01-31T23:59:59.999+01:00';

// The same course with in-person classes. Buyers must know where and when the
// classes are before they pay, so payment opens only once `details` is filled
// in, for example 'Saturdays 10 am to 1 pm from 6 February, 12 Example Road'.
// Until then the site shows the price and a WhatsApp button.
const IN_PERSON = { priceNGN: 50000, details: '' };

function promoIsActive(now = new Date()) {
  return now.getTime() <= new Date(PROMO_ENDS_AT).getTime();
}

function promoPriceNGN(now = new Date()) {
  return promoIsActive(now) ? PROMO_PRICE_NGN : REGULAR_PRICE_NGN;
}

module.exports = {
  PROMO_COLLECTION, PROMO_PRICE_NGN, REGULAR_PRICE_NGN, PROMO_ENDS_AT, promoIsActive, promoPriceNGN, IN_PERSON,
};
