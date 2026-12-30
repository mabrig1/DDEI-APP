const { asyncRouter } = require('../middleware/asyncHandler');
const { createApplication, listAllMine, listMyApplications, trackApplication } = require('../controllers/applicationController');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();

router.post('/', rateLimit({ windowMs: 60 * 60 * 1000, max: 60, namespace: 'applications' }), optionalAuth, createApplication);
router.get('/me', requireAuth, listMyApplications);
router.get('/all', requireAuth, listAllMine);
router.post('/track', rateLimit({ windowMs: 15 * 60 * 1000, max: 60, namespace: 'application-track' }), trackApplication);

module.exports = router;
