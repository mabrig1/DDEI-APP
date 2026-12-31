const {
  listApplications,
  updateApplicationStatus,
  listRecruitmentApplications,
  updateRecruitmentApplication,
  listUsers,
  listSubscriptions,
  setUserPremium,
  setUserPassword,
  grantScholarship,
  createAccessLink,
  grantCourseAccess,
  messageUser,
  broadcastMessage,
} = require('../controllers/adminController');
const { login, recover, changeCredentials, forgotPassword, resetPassword } = require('../controllers/adminCredentialController');
const { getAdmin: getServiceUpdateAdmin, postUpdate: postServiceUpdate } = require('../controllers/serviceUpdateController');
const {
  overview,
  courseAnalytics,
  userAnalytics,
  activityFeed,
  learnerBoard,
  trafficSources,
} = require('../controllers/analyticsController');
const { requireAdmin } = require('../middleware/adminAuth');
const { asyncHandler, asyncRouter } = require('../middleware/asyncHandler');
const { listInquiries, updateInquiry } = require('../controllers/partnerController');
const {
  listAffiliates,
  updateAffiliate,
  listAffiliateCommissions,
  recordPayout,
  recordSalary,
  setFieldRole,
  voidCommission,
} = require('../controllers/affiliateController');
const {
  listAllOpportunities,
  createOpportunity,
  updateOpportunity,
  listPlacements,
  createPlacement,
  deletePlacement,
} = require('../controllers/opportunityController');
const { getMemberWork, listTeam, reviewReport } = require('../controllers/teamController');
const { downloadBackup } = require('../controllers/backupController');
const { adminRateLimit } = require('../middleware/adminRateLimit');
const { listAdminTickets, replyToTicket, changeTicketStatus } = require('../controllers/supportController');

const { runSwarm, swarmStatus } = require('../utils/managementSwarm');
const router = asyncRouter();
router.get('/swarm', requireAdmin, asyncHandler(async (req, res) => res.json(await swarmStatus())));
router.post('/swarm/run', requireAdmin, adminRateLimit('swarm-run', 5), asyncHandler(async (req, res) => res.json(await runSwarm('admin'))));

const adminAuthLimiter = adminRateLimit('admin-login');
router.post('/login', adminAuthLimiter, login);
router.post('/recover', adminRateLimit('admin-bootstrap'), recover);
router.post('/forgot-password', adminRateLimit('admin-forgot', 5), forgotPassword);
router.post('/reset-password', adminRateLimit('admin-reset'), resetPassword);
router.patch('/credentials', requireAdmin, changeCredentials);
router.post('/backup', requireAdmin, adminRateLimit('admin-backup'), asyncHandler(downloadBackup));
router.get('/applications', requireAdmin, listApplications);
router.patch('/applications/:id', requireAdmin, updateApplicationStatus);
router.patch('/applications/:id/scholarship', requireAdmin, grantScholarship);
router.get('/recruitment-applications', requireAdmin, asyncHandler(listRecruitmentApplications));
router.patch('/recruitment-applications/:id', requireAdmin, asyncHandler(updateRecruitmentApplication));
router.get('/users', requireAdmin, listUsers);
router.patch('/users/:id/premium', requireAdmin, setUserPremium);
router.patch('/users/:id/password', requireAdmin, setUserPassword);
router.post('/users/:id/grant-course', requireAdmin, asyncHandler(grantCourseAccess));
router.get('/subscriptions', requireAdmin, listSubscriptions);
// Support inbox is accessible only with an authenticated administrator session.
router.get('/support/tickets', requireAdmin, asyncHandler(listAdminTickets));
router.post('/support/tickets/:id/reply', requireAdmin, asyncHandler(replyToTicket));
router.patch('/support/tickets/:id/status', requireAdmin, asyncHandler(changeTicketStatus));
router.post('/access-link', requireAdmin, createAccessLink);
router.post('/users/:id/message', requireAdmin, messageUser);
router.post('/broadcast', requireAdmin, broadcastMessage);
router.get('/service-update', requireAdmin, getServiceUpdateAdmin);
router.post('/service-update', requireAdmin, postServiceUpdate);
router.get('/analytics/sources', requireAdmin, asyncHandler(trafficSources));
router.get('/analytics/overview', requireAdmin, asyncHandler(overview));
router.get('/analytics/courses', requireAdmin, asyncHandler(courseAnalytics));
router.get('/analytics/user/:id', requireAdmin, asyncHandler(userAnalytics));
router.get('/analytics/feed', requireAdmin, asyncHandler(activityFeed));
router.get('/analytics/learners', requireAdmin, asyncHandler(learnerBoard));
router.get('/partner-inquiries', requireAdmin, asyncHandler(listInquiries));
router.patch('/partner-inquiries/:id', requireAdmin, asyncHandler(updateInquiry));
// Real vacancies and confirmed placements. Kept apart from affiliates, who earn
// commission and are never reported as employed.
router.get('/opportunities', requireAdmin, listAllOpportunities);
router.post('/opportunities', requireAdmin, createOpportunity);
router.patch('/opportunities/:id', requireAdmin, updateOpportunity);
router.get('/placements', requireAdmin, listPlacements);
router.post('/placements', requireAdmin, createPlacement);
router.delete('/placements/:id', requireAdmin, deletePlacement);
router.get('/affiliates', requireAdmin, listAffiliates);
router.patch('/affiliates/:id', requireAdmin, updateAffiliate);
router.get('/affiliates/:id/commissions', requireAdmin, listAffiliateCommissions);
router.post('/affiliates/:id/payouts', requireAdmin, recordPayout);
router.put('/affiliates/:id/field-role', requireAdmin, setFieldRole);
router.post('/affiliates/:id/salaries', requireAdmin, recordSalary);
// Work reports, pitches and follow-ups of the people who hold a team role.
router.get('/team', requireAdmin, listTeam);
router.get('/team/:id', requireAdmin, getMemberWork);
router.patch('/team/reports/:id', requireAdmin, reviewReport);
router.post('/affiliate-commissions/:id/void', requireAdmin, voidCommission);

module.exports = router;
