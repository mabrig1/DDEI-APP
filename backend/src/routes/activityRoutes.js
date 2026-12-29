const { asyncRouter } = require('../middleware/asyncHandler');
const { ping } = require('../controllers/activityController');
const { requireAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();

router.post('/ping', requireAuth, rateLimit({ windowMs: 5 * 60 * 1000, max: 10, namespace: 'activity', by: (req) => req.userId }), ping);

module.exports = router;
