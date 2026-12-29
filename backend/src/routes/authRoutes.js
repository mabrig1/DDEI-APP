const { asyncRouter } = require('../middleware/asyncHandler');
const { register, login, me, forgotPassword, resetPassword } = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();

const byEmail = (req) => req.body?.email;
const authLimiter = [
  rateLimit({ windowMs: 15 * 60 * 1000, max: 200, namespace: 'user-auth' }),
  rateLimit({ windowMs: 15 * 60 * 1000, max: 10, namespace: 'user-auth-email', by: byEmail }),
];
const recoveryLimiter = [
  rateLimit({ windowMs: 60 * 60 * 1000, max: 60, namespace: 'user-recovery' }),
  rateLimit({ windowMs: 60 * 60 * 1000, max: 5, namespace: 'user-recovery-email', by: byEmail }),
];

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/forgot-password', recoveryLimiter, forgotPassword);
router.post('/reset-password', recoveryLimiter[0], resetPassword);
router.get('/me', requireAuth, me);

module.exports = router;
