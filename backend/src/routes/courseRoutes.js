const { asyncRouter } = require('../middleware/asyncHandler');
const {
  listCourses,
  getCourse,
  updateProgress,
  saveLessonWork,
  submitQuiz,
  coachCourse,
  reasonAboutLesson,
  interpretCourseImage,
  getProgress,
  selectCourse,
  getCertificate,
} = require('../controllers/courseController');
const { requireAuth } = require('../middleware/auth');
const { requireActiveAccess } = require('../middleware/access');
const { rateLimit } = require('../middleware/security');

const router = asyncRouter();
const coachRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, namespace: 'course-coach', by: (req) => req.userId });

router.get('/', listCourses);
router.get('/:id', requireAuth, requireActiveAccess, getCourse);
router.get('/:id/progress', requireAuth, getProgress);
router.post('/:id/select', requireAuth, requireActiveAccess, selectCourse);
router.post('/:id/lessons/:lessonId/complete', requireAuth, requireActiveAccess, updateProgress);
router.post('/:id/lessons/:lessonId/work', requireAuth, requireActiveAccess, saveLessonWork);
router.post('/:id/lessons/:lessonId/quiz', requireAuth, requireActiveAccess, submitQuiz);
router.post('/:id/coach', requireAuth, coachRateLimit, requireActiveAccess, coachCourse);
router.post('/:id/reason', requireAuth, coachRateLimit, requireActiveAccess, reasonAboutLesson);
router.post('/:id/vision', requireAuth, coachRateLimit, requireActiveAccess, interpretCourseImage);
router.get('/:id/certificate', requireAuth, getCertificate);

module.exports = router;
