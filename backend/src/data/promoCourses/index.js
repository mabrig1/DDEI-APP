// Turns the plain-text lessons in part1.js … part12.js into catalogue courses.
//
//   # id | CERT | Title | Category | skillId,skillId     starts a course
//   > description
//   ## Module title        ### Lesson title
//   plain line = paragraph     * = key takeaway     ! = practical task
//   $ Worksheet title | heading | heading      a sheet to fill in (optional)
//   ? question   + correct answer   - wrong answer   = explanation
//   @ Capstone title, followed by its brief and * deliverables
//
// A course that breaks the format stops the server at start-up and fails the
// tests, so a half-written lesson can never go on sale.
const crypto = require('crypto');
const { PROMO_COLLECTION, promoPriceNGN, IN_PERSON } = require('./promo');
const { DECISIONS } = require('./decisions');
const { WORKSHOPS } = require('./workshops');

const SOURCES = [
  require('./part1'), require('./part2'), require('./part3'), require('./part4'), require('./part5'),
  require('./part6'), require('./part7'), require('./part8'), require('./part9'), require('./part10'),
  require('./part11'), require('./part12'),
];

const MODULES_PER_COURSE = 5;
const LESSONS_PER_MODULE = 2;
const QUESTIONS_PER_MODULE = 3;

function hash(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

// The first answer in the text is the correct one. Order the options by a hash
// so learners see it in different places, but always in the same place for one
// question: saved quiz attempts must keep matching.
function shuffleOptions(question, answers) {
  const options = [...answers].sort((a, b) => (hash(question + a) < hash(question + b) ? -1 : 1));
  return { options, correctIndex: options.indexOf(answers[0]) };
}

function startCourse(line) {
  const [id, certCode, title, category, skills] = line.split('|').map((part) => part.trim());
  return {
    id, slug: id, title, description: '', category,
    skillIds: (skills || '').split(',').map((skill) => skill.trim()).filter(Boolean),
    estimatedHours: 12, // reading, ten practical tasks and the final project
    collection: PROMO_COLLECTION,
    specialCourse: true,
    isCertified: true,
    certCode,
    purchasePlan: `promo-${id}`,
    get price() { return promoPriceNGN(); },
    modules: [],
    capstone: null,
  };
}

function parseCourses(source) {
  const courses = [];
  let course; let mod; let lesson; let question;

  source.split('\n').map((line) => line.trim()).filter(Boolean).forEach((line) => {
    const gap = line.indexOf(' ');
    const mark = line.slice(0, gap);
    const text = line.slice(gap + 1).trim();
    if (mark === '#') {
      course = startCourse(text);
      courses.push(course);
      mod = lesson = question = null;
    } else if (mark === '>') {
      course.description = text;
    } else if (mark === '##') {
      const number = course.modules.length + 1;
      const id = `${course.id}-m${number}`;
      mod = { id, title: `Module ${number}: ${text}`, lessons: [], quiz: { id: `${id}-quiz`, questions: [] } };
      course.modules.push(mod);
      lesson = question = null;
    } else if (mark === '###') {
      lesson = {
        id: `${mod.id}-l${mod.lessons.length + 1}`, title: text, content: [], keyTakeaways: [],
        decision: DECISIONS.get(`${course.id}/${text}`) || null,
        workshop: WORKSHOPS.get(`${course.id}/${text}`) || null,
        worksheet: null,
      };
      mod.lessons.push(lesson);
    } else if (mark === '@') {
      course.capstone = {
        title: text, brief: '', deliverables: [],
        submission: 'Keep your finished work as one folder or link for your portfolio, and ask someone who knows the subject to review it.',
      };
      lesson = question = null;
    } else if (mark === '*') {
      (course.capstone ? course.capstone.deliverables : lesson.keyTakeaways).push(text);
    } else if (mark === '!') {
      lesson.content.push(`<strong>Your task:</strong> ${text}`);
    } else if (mark === '$') {
      const [title, ...fields] = text.split('|').map((part) => part.trim());
      lesson.worksheet = { title, fields };
    } else if (mark === '?') {
      question = { id: `${mod.quiz.id}-q${mod.quiz.questions.length + 1}`, question: text, answers: [], explanation: '' };
      mod.quiz.questions.push(question);
    } else if (mark === '+') {
      question.answers.unshift(text);
    } else if (mark === '-') {
      question.answers.push(text);
    } else if (mark === '=') {
      question.explanation = text;
    } else if (course.capstone) {
      course.capstone.brief = line;
    } else {
      lesson.content.push(line);
    }
  });

  courses.forEach((item) => item.modules.forEach((m) => {
    m.quiz.questions = m.quiz.questions.map(({ answers, ...rest }) => ({
      id: rest.id, question: rest.question, ...shuffleOptions(rest.question, answers), explanation: rest.explanation,
    }));
  }));
  return courses;
}

function courseProblems(course) {
  const problems = [];
  const expect = (ok, message) => { if (!ok) problems.push(`${course.id}: ${message}`); };
  expect(/^[a-z0-9-]+$/.test(course.id), 'invalid id');
  expect(/^[A-Z]{3}$/.test(course.certCode), 'certificate code must be three capitals');
  expect(course.title && course.category && course.description && course.skillIds.length, 'missing title, category, description or skill');
  expect(course.modules.length === MODULES_PER_COURSE, `has ${course.modules.length} modules`);
  course.modules.forEach((mod) => {
    expect(mod.lessons.length === LESSONS_PER_MODULE, `${mod.title} has ${mod.lessons.length} lessons`);
    mod.lessons.forEach((lesson) => {
      expect(lesson.content.length === 4 && lesson.content[3].startsWith('<strong>Your task:'), `${lesson.title} needs three paragraphs and a task`);
      expect(lesson.keyTakeaways.length === 3, `${lesson.title} needs three takeaways`);
      const choices = lesson.decision ? lesson.decision.choices : [];
      expect(choices.length === 3 && lesson.decision.situation && choices.every((choice) => choice.text && choice.feedback)
        && choices.filter((choice) => choice.best).length === 1, `${lesson.title} needs a decision with three explained choices and one best answer`);
      const { steps = [], example = '', mistakes = [] } = lesson.workshop || {};
      expect(steps.length === 4 && mistakes.length === 2 && example.length > 300, `${lesson.title} needs four steps, a worked example and two mistakes`);
      expect(!lesson.worksheet || (lesson.worksheet.title && lesson.worksheet.fields.length >= 4 && lesson.worksheet.fields.every(Boolean)), `${lesson.title} needs a worksheet title and at least four headings`);
    });
    expect(mod.quiz.questions.length === QUESTIONS_PER_MODULE, `${mod.title} has ${mod.quiz.questions.length} questions`);
    mod.quiz.questions.forEach((q) => {
      expect(new Set(q.options).size === 4 && q.correctIndex >= 0 && q.explanation, `check the answers to "${q.question}"`);
    });
  });
  expect(course.capstone && course.capstone.brief && course.capstone.deliverables.length === 4, 'needs a complete final project');
  return problems;
}

const PROMO_COURSES = SOURCES.flatMap(parseCourses);
const problems = PROMO_COURSES.flatMap(courseProblems);
if (problems.length) throw new Error(`Promo course text has errors:\n${problems.join('\n')}`);

// One Paystack plan per course. The amount is read when checkout starts.
const PROMO_PLANS = Object.fromEntries(PROMO_COURSES.map((course) => [course.purchasePlan, {
  get amountNGN() { return promoPriceNGN(); },
  label: `${course.title} — Full Course + Certificate`,
  type: 'course',
  courseId: course.id,
}]));

// "Online + in-person" gives the same online access. Payments in the admin show
// this plan name, so the team can see who has a place in the classes.
function inPersonPlans({ priceNGN, details } = IN_PERSON) {
  if (!details) return {};
  return Object.fromEntries(PROMO_COURSES.map((course) => [`${course.purchasePlan}-in-person`, {
    amountNGN: priceNGN,
    label: `${course.title} — Online + In-person Classes (${details}) + Certificate`,
    type: 'course',
    courseId: course.id,
  }]));
}
Object.assign(PROMO_PLANS, inPersonPlans());

module.exports = { PROMO_COURSES, PROMO_PLANS, inPersonPlans };
