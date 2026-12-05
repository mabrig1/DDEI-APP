const { asyncRouter } = require('../middleware/asyncHandler');
const { getPublic } = require('../controllers/serviceUpdateController');

const router = asyncRouter();

router.get('/', getPublic);

module.exports = router;
