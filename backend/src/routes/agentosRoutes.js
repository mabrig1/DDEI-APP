const { limited, programme, requireAgentos } = require('../controllers/agentosController');
const { remindTeam, teamStatus } = require('../controllers/teamReminderController');
const { setFieldRole, updateAffiliate } = require('../controllers/affiliateController');
const { updateRecruitmentApplication } = require('../controllers/adminController');
const { asyncRouter } = require('../middleware/asyncHandler');

// Server to server, for the owner's private AgentOS dashboard. Money is never
// handled here: payouts and salaries are recorded in the DDEI admin.
const router = asyncRouter();

router.use(requireAgentos);
router.get('/programme', programme);
router.get('/team', teamStatus);
router.post('/team/remind', remindTeam);
router.patch('/affiliates/:id', limited(updateAffiliate, ['status']));
router.put('/affiliates/:id/field-role', limited(setFieldRole, ['active']));
router.patch('/recruitment/:id', limited(updateRecruitmentApplication, ['status']));

module.exports = router;
