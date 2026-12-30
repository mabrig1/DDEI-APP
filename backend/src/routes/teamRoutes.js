const { claimRole, createLead, deleteLead, draft, followUp, getDashboard, requireTeam, saveReport, setDuty } = require('../controllers/teamController');
const { requireAuth } = require('../middleware/auth');
const { rateLimit } = require('../middleware/security');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');

// The work dashboard of people who hold a role on the team.
const router = asyncRouter();
const claimLimit = rateLimit({ windowMs: 60 * 60 * 1000, max: 10, namespace: 'team-claim' });
const draftLimit = rateLimit({ windowMs: 60 * 60 * 1000, max: 30, namespace: 'team-draft' });

router.post('/claim', claimLimit, requireAuth, asyncHandler(claimRole));
router.use(requireAuth, asyncHandler(requireTeam));
router.get('/me', asyncHandler(getDashboard));
router.put('/reports', asyncHandler(saveReport));
router.put('/duties', asyncHandler(setDuty));
router.post('/draft', draftLimit, asyncHandler(draft));
router.post('/leads', asyncHandler(createLead));
router.post('/leads/:id/follow-up', asyncHandler(followUp));
router.delete('/leads/:id', asyncHandler(deleteLead));

module.exports = router;
