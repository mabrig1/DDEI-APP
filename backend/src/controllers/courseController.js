const crypto = require('crypto');
const User = require('../models/User');
const { COURSES } = require('../data/courseCatalog');
const { PROMO_COLLECTION, PROMO_ENDS_AT, REGULAR_PRICE_NGN, promoIsActive, IN_PERSON } = require('../data/promoCourses/promo');
const { logActivity } = require('../utils/activityLogger');
const { COACH_ACTIONS, questionLimit, runCourseCoach } = require('../utils/courseCoachAgent');
const { generateTutorReply } = require('../utils/aiTutorInference');
const { interpretLessonImage } = require('../utils/aiVisionInference');

function findCourse(id) {
  return COURSES.find((c) => c.id === id) || null;
}

function sanitizeCourse(course) {
  return {
    ...course,
    modules: course.modules.map((mod) => ({
      ...mod,
      quiz: {
        id: mod.quiz.id,
        questions: mod.quiz.questions.map((q) => ({
          id: q.id,
          question: q.question,
          options: q.options,
        })),
      },
    })),
  };
}

// Buyers see the lesson titles and the offer's end date before they pay.
function promoSummary(course) {
  if (course.collection !== PROMO_COLLECTION) return {};
  return {
    collection: course.collection,
    inPerson: {
      priceNGN: IN_PERSON.priceNGN,
      details: IN_PERSON.details || null,
      purchasePlan: IN_PERSON.details ? `${course.purchasePlan}-in-person` : null,
    },
    outline: course.modules.map((mod) => ({ title: mod.title, lessons: mod.lessons.map((lesson) => lesson.title) })),
    ...(promoIsActive() ? { promoEndsAt: PROMO_ENDS_AT, priceAfterPromo: REGULAR_PRICE_NGN } : {}),
  };
}

function courseSummary(course) {
  const lessonCount = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    description: course.description,
    skillIds: course.skillIds,
    category: course.category,
    estimatedHours: course.estimatedHours,
    moduleCount: course.modules.length,
    lessonCount,
    worksheetCount: course.modules.flatMap((mod) => mod.lessons).filter((lesson) => lesson.worksheet).length,
    isCertified: course.isCertified || false,
    price: course.price || null,
    earlyBirdPrice: course.earlyBirdPrice || null,
    specialCourse: course.specialCourse || false,
    paidOnly: Boolean(course.paidOnly || (course.specialCourse && course.purchasePlan)),
    durationDays: course.durationDays || null,
    purchasePlan: course.purchasePlan || null,
    ...promoSummary(course),
  };
}

function listCourses(req, res) {
  // The same public list for every visitor. One stored copy a minute keeps the
  // site quick during a promotion; `*` lets that copy serve both site addresses.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
  res.json({ courses: COURSES.map(courseSummary) });
}

async function getCourse(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const sanitized = sanitizeCourse(course);

  let progress = null;
  if (req.userId) {
    const user = await User.findById(req.userId);
    progress = user && user.courseProgress
      ? user.courseProgress.find((p) => p.courseId === course.id) || null
      : null;
  }

  res.json({ course: sanitized, progress });
}

function findLesson(course, lessonId) {
  for (const mod of course.modules) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) return { module: mod, lesson };
  }
  return null;
}

function findQuizByLessonOrModule(course, lessonId) {
  const mod = course.modules.find(
    (m) => m.quiz.id === lessonId || m.lessons.some((l) => l.id === lessonId)
  );
  return mod ? mod.quiz : null;
}

async function getOrCreateProgress(userId, courseId) {
  const user = await User.findById(userId);
  if (!user) return null;
  if (!user.courseProgress) user.courseProgress = [];
  let progress = user.courseProgress.find((p) => p.courseId === courseId);
  if (!progress) {
    user.courseProgress.push({ courseId, completedLessons: [], quizAttempts: [], updatedAt: new Date() });
    progress = user.courseProgress[user.courseProgress.length - 1];
  }
  return { user, progress };
}

async function updateProgress(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const { lessonId } = req.params;
  const found = findLesson(course, lessonId);
  if (!found) return res.status(404).json({ message: 'Lesson not found' });

  const completed = req.body.completed !== false;

  const result = await getOrCreateProgress(req.userId, course.id);
  if (!result) return res.status(404).json({ message: 'User not found' });
  const { user, progress } = result;

  let newlyCompleted = false;
  if (completed) {
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
      newlyCompleted = true;
    }
  } else {
    progress.completedLessons = progress.completedLessons.filter((id) => id !== lessonId);
  }
  progress.updatedAt = new Date();

  await user.save();

  if (newlyCompleted) {
    logActivity(user._id, user.name, 'lesson_completed', {
      courseId: course.id,
      courseTitle: course.title,
      lessonId,
      lessonTitle: found.lesson.title,
    });
    const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    if (progress.completedLessons.length >= totalLessons) {
      logActivity(user._id, user.name, 'course_completed', {
        courseId: course.id,
        courseTitle: course.title,
      });
    }
  }

  res.json({ lessonId, completed, progress });
}

const MAX_TASK_WORK = 3000;

// Saves the learner's own practice: their answer to the lesson's task and the
// choice they made. It is never graded and does not affect the certificate.
// The 2027 courses check real work before a certificate: every lesson, a pass in
// every module quiz, and the final project handed in on the site.
const PASS_MARK = 0.7;
const MIN_PROJECT_LENGTH = 200;
const projectIdOf = (course) => (course.collection === PROMO_COLLECTION && course.capstone ? `${course.id}-project` : null);

function certificateTasksLeft(course, progress) {
  if (!projectIdOf(course)) return [];
  const attempts = (progress && progress.quizAttempts) || [];
  const failed = course.modules.filter((mod) => !attempts.some((a) => a.lessonId === mod.quiz.id && a.total > 0 && a.score / a.total >= PASS_MARK));
  const project = ((progress && progress.lessonWork) || []).find((item) => item.lessonId === projectIdOf(course));
  return [
    ...(failed.length ? [`pass ${failed.length} more module quiz${failed.length === 1 ? '' : 'zes'}`] : []),
    ...(project && (project.task || '').trim().length >= MIN_PROJECT_LENGTH ? [] : ['hand in your final project']),
  ];
}

async function saveLessonWork(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const { lessonId } = req.params;
  const isProject = lessonId === projectIdOf(course);
  const found = findLesson(course, lessonId);
  if (!found && !isProject) return res.status(404).json({ message: 'Lesson not found' });

  const { task, choice } = req.body || {};
  if (task === undefined && choice === undefined) return res.status(400).json({ message: 'Nothing to save' });
  if (task !== undefined && (typeof task !== 'string' || task.length > MAX_TASK_WORK)) {
    return res.status(400).json({ message: `Your work must be text of up to ${MAX_TASK_WORK.toLocaleString('en')} characters` });
  }
  if (isProject && (task || '').trim().length < MIN_PROJECT_LENGTH) {
    return res.status(400).json({ message: `Describe your finished project in at least ${MIN_PROJECT_LENGTH} characters` });
  }
  const choices = found && found.lesson.decision ? found.lesson.decision.choices.length : 0;
  if (choice !== undefined && !(Number.isInteger(choice) && choice >= 0 && choice < choices)) {
    return res.status(400).json({ message: 'That choice is not in this lesson' });
  }

  const result = await getOrCreateProgress(req.userId, course.id);
  if (!result) return res.status(404).json({ message: 'User not found' });
  const { user, progress } = result;
  let work = progress.lessonWork.find((item) => item.lessonId === lessonId);
  if (!work) {
    progress.lessonWork.push({ lessonId });
    work = progress.lessonWork[progress.lessonWork.length - 1];
  }
  if (task !== undefined) work.task = task;
  if (choice !== undefined) work.choice = choice;
  work.updatedAt = new Date();
  progress.updatedAt = new Date();
  await user.save();
  res.json({ work });
}

async function submitQuiz(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const quiz = findQuizByLessonOrModule(course, req.params.lessonId);
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];

  const results = quiz.questions.map((q, idx) => {
    const selectedIndex = typeof answers[idx] === 'number' ? answers[idx] : null;
    const correct = selectedIndex === q.correctIndex;
    return {
      id: q.id,
      question: q.question,
      selectedIndex,
      correct,
      explanation: q.explanation,
    };
  });

  const score = results.filter((r) => r.correct).length;
  const total = results.length;
  const passed = total > 0 && score / total >= PASS_MARK;

  if (req.userId) {
    const result = await getOrCreateProgress(req.userId, course.id);
    if (result) {
      const { user, progress } = result;
      progress.quizAttempts.push({
        lessonId: quiz.id,
        score,
        total,
        attemptedAt: new Date(),
      });
      progress.updatedAt = new Date();
      await user.save();
      logActivity(user._id, user.name, 'quiz_attempt', {
        courseId: course.id,
        courseTitle: course.title,
        quizId: quiz.id,
        score,
        total,
        passed,
      });
    }
  }

  res.json({ score, total, passed, results });
}

async function coachCourse(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const { lessonId, action = 'ask', question = '', history = [] } = req.body || {};
  if (!lessonId) return res.status(400).json({ message: 'lessonId is required' });
  if (!COACH_ACTIONS.has(action)) {
    return res.status(400).json({
      message: `Unsupported coaching action. Choose one of: ${[...COACH_ACTIONS].join(', ')}.`,
    });
  }
  if (typeof question !== 'string' || question.length > questionLimit(action)) {
    return res.status(400).json({ message: `question must be text no longer than ${questionLimit(action).toLocaleString('en')} characters` });
  }

  const found = findLesson(course, lessonId);
  if (!found) return res.status(404).json({ message: 'Lesson not found' });

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const progress = (user.courseProgress || []).find((item) => item.courseId === course.id) || null;

  const result = await runCourseCoach({
    action,
    course,
    module: found.module,
    lesson: found.lesson,
    progress,
    question,
    history,
  });

  logActivity(user._id, user.name, 'course_coach_used', {
    courseId: course.id,
    lessonId: found.lesson.id,
    action,
    mode: result.mode,
    toolsUsed: result.toolsUsed,
  });

  res.json({
    ...result,
    action,
    lessonId: found.lesson.id,
  });
}

async function interpretCourseImage(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const { lessonId, question, image, mimeType } = req.body || {};
  if (typeof lessonId !== 'string' || !findLesson(course, lessonId)) return res.status(404).json({ message: 'Lesson not found' });
  try {
    const result = await interpretLessonImage({ question, image, mimeType });
    return res.json({ ...result, lessonId, task: 'vision' });
  } catch (error) {
    if (/^(Invalid|Unsupported|Image exceeds|Image format)/.test(error.message)) return res.status(400).json({ message: error.message });
    return res.status(503).json({ message: 'Image tutoring is temporarily unavailable' });
  }
}

async function reasonAboutLesson(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const { lessonId, question } = req.body || {};
  if (typeof lessonId !== 'string' || typeof question !== 'string' || !question.trim() || question.length > 2000) {
    return res.status(400).json({ message: 'Valid lessonId and a question of up to 2,000 characters are required' });
  }
  const found = findLesson(course, lessonId);
  if (!found) return res.status(404).json({ message: 'Lesson not found' });
  const context = [
    'Course: ' + course.title,
    'Module: ' + found.module.title,
    'Lesson: ' + found.lesson.title,
    ...(found.lesson.content || []).map(item => String(item).replace(/<[^>]*>/g, ' ').slice(0, 800)),
    ...(found.lesson.keyTakeaways || []).map(item => String(item).replace(/<[^>]*>/g, ' ').slice(0, 300))
  ].join('\n').slice(0, 4000);
  try {
    const result = await generateTutorReply({ question, task: 'reasoning', context });
    return res.json({ ...result, lessonId, task: 'reasoning' });
  } catch (error) {
    return res.status(503).json({ message: 'Advanced reasoning is temporarily unavailable. Please try again later.' });
  }
}

async function getProgress(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const progress = (user.courseProgress || []).find((p) => p.courseId === course.id) || null;
  res.json({ progress });
}

async function selectCourse(req, res) {
  const course = findCourse(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const user = await User.findByIdAndUpdate(
    req.userId,
    { activeCourseId: course.id },
    { returnDocument: 'after' }
  );
  if (!user) return res.status(404).json({ message: 'User not found' });

  res.json({ user });
}

async function getCertificate(req, res) {
  const course = findCourse(req.params.id);
  if (!course || !course.isCertified) {
    return res.status(404).json({ message: 'No certificate is available for this course.' });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const purchase = (user.purchasedCourses || []).find((p) => p.courseId === course.id);
  if (!purchase) {
    // Paid special-edition courses include the certificate in the course
    // price, and premium members keep that inclusion. Standard certified
    // courses charge a one-time certificate fee instead.
    if (course.certificateFee && !course.specialCourse && user.scholarship !== 'full') {
      return res.status(402).json({
        message: `Your certificate for "${course.title}" costs a one-time ₦${course.certificateFee.toLocaleString()} processing fee.`,
        certificateRequired: true,
        purchasePlan: 'certificate-fee',
        courseId: course.id,
        feeNGN: course.certificateFee,
      });
    }
    if (!user.hasPremiumAccess()) {
      return res.status(402).json({ message: 'Purchase this course to receive a certificate.' });
    }
  }

  const allLessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const progress = (user.courseProgress || []).find((p) => p.courseId === course.id);
  const completed = progress ? progress.completedLessons : [];
  const allDone = allLessonIds.every((id) => completed.includes(id));

  if (!allDone) {
    return res.status(400).json({
      message: `Complete all ${allLessonIds.length} lessons to earn your certificate.`,
      completedCount: completed.length,
      totalCount: allLessonIds.length,
    });
  }

  // A certificate that was already issued stays valid.
  const left = purchase && purchase.certificateId ? [] : certificateTasksLeft(course, progress);
  if (left.length) {
    return res.status(400).json({ message: `Before your certificate: ${left.join(', and ')}.`, tasksLeft: left });
  }

  const certPrefix = `DSB-${course.certCode || 'PE'}`;
  if (purchase && !purchase.certificateId) {
    purchase.certificateId = `${certPrefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    await user.save();
    logActivity(user._id, user.name, 'certificate_issued', {
      courseId: course.id,
      courseTitle: course.title,
      certificateId: purchase.certificateId,
    });
  }

  const certificateId = (purchase && purchase.certificateId) ||
    `${certPrefix}-${user._id.toString().slice(-6).toUpperCase()}`;

  res.json({
    certificate: {
      id: certificateId,
      recipientName: user.name,
      courseName: course.title,
      courseCategory: course.category,
      issuedAt: new Date(),
      issuer: 'Destiny Skills Bridge',
    },
  });
}

module.exports = {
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
};
