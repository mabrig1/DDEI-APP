const {
  createRecruitmentApplication,
  listMyRecruitmentApplications,
  listRoles,
} = require('../controllers/recruitmentController');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');

const router = asyncRouter();
const applicationLimit = rateLimit({ windowMs: 60 * 60 * 1000, max: 5, namespace: 'recruitment' });

router.post('/', applicationLimit, optionalAuth, createRecruitmentApplication);
router.get('/roles', listRoles);
router.get('/me', requireAuth, asyncHandler(listMyRecruitmentApplications));

module.exports = router;
