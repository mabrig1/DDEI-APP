const { asyncRouter } = require('../middleware/asyncHandler');
const { chat } = require('../controllers/advisorController');
const { requireAuth } = require('../middleware/auth');
const { requirePremium } = require('../middleware/access');

const router = asyncRouter();

router.post('/chat', requireAuth, requirePremium, chat);

module.exports = router;
