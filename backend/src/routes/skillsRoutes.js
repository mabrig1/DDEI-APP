const { asyncRouter } = require('../middleware/asyncHandler');
const { listSkills } = require('../controllers/skillsController');

const router = asyncRouter();

router.get('/', listSkills);

module.exports = router;
