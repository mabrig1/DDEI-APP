const { initializePayment, verifyPayment, paystackWebhook, myPayments } = require('../controllers/paymentController');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();

router.post('/initialize', rateLimit({ windowMs: 15 * 60 * 1000, max: 200, namespace: 'payment-init' }), optionalAuth, rateLimit({ windowMs: 15 * 60 * 1000, max: 10, namespace: 'payment-init-buyer', by: (req) => req.userId || req.body?.email }), asyncHandler(initializePayment));
router.get('/mine', requireAuth, asyncHandler(myPayments));
router.get('/verify/:reference', rateLimit({ windowMs: 15 * 60 * 1000, max: 20, namespace: 'payment-verify', by: (req) => req.params.reference }), optionalAuth, asyncHandler(verifyPayment));
router.post('/webhook', asyncHandler(paystackWebhook));

module.exports = router;
