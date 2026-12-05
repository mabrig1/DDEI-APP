const { asyncRouter } = require('../middleware/asyncHandler');
const { listOpportunities } = require('../controllers/skillsController');

const router = asyncRouter();

router.get('/', listOpportunities);

module.exports = router;
