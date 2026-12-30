const { chat, check } = require('../controllers/helpController');
const { createTicket, listMyTickets, replyAsLearner } = require('../controllers/supportController');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();

router.post('/chat', rateLimit({ windowMs: 15 * 60 * 1000, max: 400, namespace: 'help-chat' }), optionalAuth, asyncHandler(chat));
router.post('/check', rateLimit({ windowMs: 15 * 60 * 1000, max: 120, namespace: 'help-check' }), optionalAuth, asyncHandler(check));
router.post('/tickets', requireAuth,
  rateLimit({ windowMs: 60 * 60 * 1000, max: 8, namespace: 'help-ticket' }), asyncHandler(createTicket));
router.get('/tickets', requireAuth, asyncHandler(listMyTickets));
router.post('/tickets/:id/reply', requireAuth,
  rateLimit({ windowMs: 60 * 60 * 1000, max: 20, namespace: 'help-reply' }), asyncHandler(replyAsLearner));

module.exports = router;
