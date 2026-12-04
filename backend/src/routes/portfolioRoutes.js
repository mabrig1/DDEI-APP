const { asyncRouter } = require('../middleware/asyncHandler');
const { generatePortfolio } = require('../controllers/portfolioController');
const { requireAuth } = require('../middleware/auth');
const { requirePremium } = require('../middleware/access');

const router = asyncRouter();

router.post('/generate', requireAuth, requirePremium, generatePortfolio);

module.exports = router;
