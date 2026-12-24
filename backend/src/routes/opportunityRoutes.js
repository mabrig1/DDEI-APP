const { asyncRouter } = require('../middleware/asyncHandler');
const { listOpportunities } = require('../controllers/opportunityController');

const router = asyncRouter();

router.get('/', listOpportunities);

module.exports = router;
