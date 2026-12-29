const { apply, myAffiliate, recordHostrxSale, savePayoutDetails, terms, trackClick } = require('../controllers/affiliateController');
const { requireAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');
const { asyncRouter } = require('../middleware/asyncHandler');

const router = asyncRouter();

router.get('/terms', terms);
router.get('/me', requireAuth, myAffiliate);
router.post('/apply', rateLimit({ windowMs: 60 * 60 * 1000, max: 60, namespace: 'affiliate-apply' }), requireAuth, apply);
router.put('/payout-details', rateLimit({ windowMs: 15 * 60 * 1000, max: 10, namespace: 'affiliate-payout' }), requireAuth, savePayoutDetails);
// Server to server, authenticated by HOSTRX_SALES_SECRET.
router.post('/hostrx-sales', recordHostrxSale);
router.post('/click', rateLimit({ windowMs: 15 * 60 * 1000, max: 600, namespace: 'affiliate-click' }), trackClick);

module.exports = router;
