const { getVault } = require('../controllers/vaultController');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');

const router = asyncRouter();

router.get('/', asyncHandler(getVault));

module.exports = router;
