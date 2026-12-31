const test = require('node:test');
const assert = require('node:assert/strict');
const { PROMO_COURSES, PROMO_PLANS, inPersonPlans } = require('../src/data/promoCourses');
const { WORKSHOPS } = require('../src/data/promoCourses/workshops');
const { promoPriceNGN, promoIsActive } = require('../src/data/promoCourses/promo');
const { COURSES } = require('../src/data/courseCatalog');
const { SKILLS } = require('../src/data/skills');
const { PLANS } = require('../src/controllers/paymentController');
const { listCourses, getCourse } = require('../src/controllers/courseController');
const { entitlementForPlan } = require('../src/utils/paymentEntitlements');

test('the 2027 collection has thirty complete courses with unique ids', () => {
  assert.equal(PROMO_COURSES.length, 30);
  assert.equal(new Set(COURSES.map((c) => c.id)).size, COURSES.length);
  const codes = COURSES.map((c) => c.certCode).filter(Boolean);
  assert.equal(new Set(codes).size, codes.length, 'certificate codes must not clash');
  const skills = new Set(SKILLS.map((s) => s.id));
  const ids = [];
  PROMO_COURSES.forEach((course) => {
    assert.equal(course.modules.flatMap((m) => m.lessons).length, 10);
    assert.equal(course.modules.flatMap((m) => m.quiz.questions).length, 15);
    course.skillIds.forEach((id) => assert.ok(skills.has(id), id));
    course.modules.forEach((m) => ids.push(m.id, m.quiz.id, ...m.lessons.map((l) => l.id), ...m.quiz.questions.map((q) => q.id)));
    // Lessons are inserted as HTML, so stray angle brackets would break the page.
    assert.doesNotMatch(JSON.stringify(course).replace(/<\/?strong>/g, ''), /[<>]/);
  });
  assert.equal(new Set(ids).size, ids.length);
});

test('every lesson shows how to do its task, with a worked example', () => {
  const lessons = PROMO_COURSES.flatMap((course) => course.modules.flatMap((mod) => mod.lessons));
  assert.equal(lessons.length, WORKSHOPS.size, 'a workshop title does not match its lesson');
  assert.equal(new Set(lessons.map((lesson) => lesson.workshop.example)).size, lessons.length);
  PROMO_COURSES.forEach((course) => {
    const words = course.modules.flatMap((mod) => mod.lessons)
      .map((lesson) => [...lesson.content, lesson.workshop.example, ...lesson.workshop.steps, ...lesson.workshop.mistakes].join(' ').split(/\s+/).length);
    assert.ok(Math.min(...words) >= 330, `${course.id} has a lesson of ${Math.min(...words)} words`);
  });
});

test('the hidden-skills courses have 12 hours of work and a worksheet for every task', () => {
  const courses = PROMO_COURSES.slice(20);
  assert.equal(courses.length, 10);
  courses.forEach((course) => {
    assert.equal(course.estimatedHours, 12);
    const sheets = course.modules.flatMap((mod) => mod.lessons).map((lesson) => lesson.worksheet);
    assert.ok(sheets.every((sheet) => sheet && sheet.fields.length === 6), course.id);
    // The headings must leave room for answers in the 3,000 characters of a task.
    assert.ok(sheets.every((sheet) => sheet.fields.join('').length < 700), course.id);
  });
  let body;
  listCourses({}, { setHeader() {}, json: (data) => { body = data; } });
  assert.equal(body.courses.find((c) => c.id === courses[0].id).worksheetCount, 10);
});

test('quiz answers are not given away by position or length', () => {
  const questions = PROMO_COURSES.flatMap((c) => c.modules.flatMap((m) => m.quiz.questions));
  const positions = [0, 0, 0, 0];
  let longest = 0;
  questions.forEach((q) => {
    positions[q.correctIndex] += 1;
    if (q.options.every((o, i) => i === q.correctIndex || o.length < q.options[q.correctIndex].length)) longest += 1;
  });
  positions.forEach((count) => assert.ok(count > questions.length * 0.15, String(positions)));
  assert.ok(longest < questions.length * 0.45, `${longest} of ${questions.length}`);
});

test('the promo price ends at midnight on 31 January 2027 in Lagos', () => {
  assert.equal(promoPriceNGN(new Date('2027-01-31T22:59:59Z')), 10000);
  assert.equal(promoPriceNGN(new Date('2027-01-31T23:00:00Z')), 15000);
  assert.equal(promoIsActive(new Date('2027-02-01T09:00:00+01:00')), false);
});

test('checkout, the course list and the date agree on the price', (t) => {
  const list = () => { let body; listCourses({}, { setHeader() {}, json: (data) => { body = data; } }); return body.courses.filter((c) => c.collection === 'master-2027'); };
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-15T12:00:00Z') });
  PROMO_COURSES.forEach((course) => {
    const plan = PLANS[course.purchasePlan];
    assert.equal(plan.amountNGN, 10000);
    assert.deepEqual(entitlementForPlan(course.purchasePlan, PLANS), { type: 'course', courseId: course.id });
  });
  assert.equal(Object.keys(PROMO_PLANS).length, 30);
  let courses = list();
  assert.equal(courses.length, 30);
  courses.forEach((c) => {
    assert.deepEqual([c.price, c.earlyBirdPrice, c.priceAfterPromo, c.paidOnly], [10000, null, 15000, true]);
    assert.equal(c.outline.length, 5);
    assert.equal(c.outline[0].content, undefined);
  });

  t.mock.timers.setTime(new Date('2027-02-01T12:00:00Z').getTime());
  courses = list();
  courses.forEach((c) => {
    assert.deepEqual([c.price, c.promoEndsAt, c.priceAfterPromo], [15000, undefined, undefined]);
    assert.equal(PLANS[c.purchasePlan].amountNGN, 15000);
  });
});

test('opening a promo course does not send the quiz answers', async () => {
  let body;
  await getCourse({ params: { id: PROMO_COURSES[0].id } }, { json: (data) => { body = data; } });
  assert.doesNotMatch(JSON.stringify(body), /correctIndex|"explanation"/);
});

test('every promo course has a cover picture for the front page', () => {
  const covers = require('node:path').join(__dirname, '../../frontend/course-covers');
  for (const course of PROMO_COURSES) assert.ok(require('node:fs').existsSync(`${covers}/${course.id}.webp`), course.id);
});

test('every promo course sits under exactly one goal button on the front page', () => {
  const site = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../frontend/index.html'), 'utf8');
  const block = site.match(/const MASTER_2027_GOALS = \{([\s\S]*?)\};/)[1];
  const ids = [...block.matchAll(/'([a-z0-9-]+)'(?!:)/g)].map((m) => m[1]);
  assert.deepEqual(ids.sort(), PROMO_COURSES.map((c) => c.id).sort());
});

test('in-person classes cost 50,000 and can be bought only once the place and dates are known', () => {
  let body;
  listCourses({}, { setHeader() {}, json: (data) => { body = data; } });
  const { inPerson } = body.courses.find((c) => c.id === PROMO_COURSES[0].id);
  assert.equal(inPerson.priceNGN, 50000);
  const plan = `${PROMO_COURSES[0].purchasePlan}-in-person`;
  assert.equal(Boolean(PLANS[plan]), Boolean(inPerson.details));
  assert.deepEqual(inPersonPlans({ priceNGN: 50000, details: '' }), {});
  const open = inPersonPlans({ priceNGN: 50000, details: 'Saturdays, Example Hall' });
  assert.equal(Object.keys(open).length, PROMO_COURSES.length);
  assert.equal(open[plan].amountNGN, 50000);
  assert.deepEqual(entitlementForPlan(plan, open), { type: 'course', courseId: PROMO_COURSES[0].id });
});

test('every final project has the text its page shows', () => {
  COURSES.filter((course) => course.capstone).forEach(({ id, capstone }) => {
    ['title', 'brief', 'submission'].forEach((field) => assert.equal(typeof capstone[field], 'string', `${id} ${field}`));
    assert.ok(capstone.deliverables.length >= 4, id);
  });
});
