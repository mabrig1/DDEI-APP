const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const User = require('../src/models/User');
const { COURSES } = require('../src/data/courseCatalog');
const { requireActiveAccess } = require('../src/middleware/access');
const { buildHelpReply } = require('../src/utils/helpBotEngine');

const webDir = path.join(__dirname, '../../frontend');

function response() {
  return {
    statusCode: 200, body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

async function checkEntitlement(user, courseId) {
  const original = User.findById;
  try {
    User.findById = async () => user;
    const res = response();
    let nextCalled = false;
    await requireActiveAccess({ params: { id: courseId }, userId: 'sample' }, res, () => { nextCalled = true; });
    return { res, nextCalled };
  } finally {
    User.findById = original;
  }
}

test('legacy and new trial dates never unlock course lessons, even far in the future', async () => {
  const standard = COURSES.find((course) => !course.paidOnly);
  assert.ok(standard, 'A standard course must exist');
  const user = new User({
    name: 'Legacy learner', email: 'legacy-demo@example.com', password: 'not-a-real-secret',
    trialExpiresAt: new Date('2099-01-01T00:00:00Z'), scholarship: 'none',
  });
  assert.equal(user.hasActiveAccess(), false);
  const { res, nextCalled } = await checkEntitlement(user, standard.id);
  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 402);
  assert.equal(res.body.demoUrl, '/#demo');
  assert.equal(res.body.courseId, standard.id);
  assert.doesNotMatch(res.body.message, /trial/i);
});

test('paid courses, Premium and scholarships retain their correct permissions', async () => {
  const standard = COURSES.find((course) => !course.paidOnly);
  const special = COURSES.find((course) => course.paidOnly || (course.specialCourse && course.purchasePlan));
  assert.ok(standard && special, 'Standard and paid-only course fixtures should exist');
  const user = new User({ name: 'Learner', email: 'learner-demo@example.com', password: 'example-password' });
  assert.equal((await checkEntitlement(user, special.id)).res.statusCode, 402);

  user.premiumExpiresAt = new Date(Date.now() + 86400000);
  user.isPremium = true;
  assert.equal((await checkEntitlement(user, standard.id)).nextCalled, true);
  assert.equal((await checkEntitlement(user, special.id)).nextCalled, false);

  user.isPremium = false; user.scholarship = 'limited';
  assert.equal((await checkEntitlement(user, standard.id)).nextCalled, true);
  assert.equal((await checkEntitlement(user, special.id)).nextCalled, false);

  user.scholarship = 'full';
  assert.equal((await checkEntitlement(user, special.id)).nextCalled, true);

  user.scholarship = 'none';
  user.purchasedCourses.push({ courseId: special.id, purchasedAt: new Date() });
  assert.equal((await checkEntitlement(user, special.id)).nextCalled, true);
});

test('no stale free-trial promises remain in public enrollment and support messaging', () => {
  for (const filename of ['index.html','admin.html','earn-online.html','links.html','partners.html']) {
    const html = fs.readFileSync(path.join(webDir, filename), 'utf8');
    assert.doesNotMatch(html, /start free week|free trial|free skill courses|trial expired|free courses/i, filename);
  }
  const html = fs.readFileSync(path.join(webDir,'index.html'),'utf8');
  for (const marker of ['id="demo"','id="demoStage"','/demo.js','/demo.css']) {
    assert.ok(html.includes(marker), marker);
  }
  const reply = buildHelpReply('Can I get a 7-day free trial?');
  assert.match(reply, /demonstration/i);
  assert.match(reply, /no longer/i);
});

test('the public demo sends nothing and matches the real courses', () => {
  const script = fs.readFileSync(path.join(webDir,'demo.js'),'utf8');
  assert.doesNotMatch(script, /\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|innerHTML/, 'Demo must have no network, storage or HTML injection');
  const list = script.slice(script.indexOf('const LESSONS = ') + 16, script.indexOf('  const STEPS'));
  const lessons = vm.runInNewContext(`(${list.trim().replace(/;$/, '')})`);
  assert.equal(lessons.length, 3);
  for (const demo of lessons) {
    const course = COURSES.find((item) => item.id === demo.courseId);
    const lesson = course.modules.flatMap((module) => module.lessons).find((item) => item.title === demo.title);
    assert.ok(course.title.startsWith(demo.full), demo.full);
    assert.ok(lesson.content.some((text) => text.includes(demo.read)), `${demo.title}: reading`);
    assert.ok(lesson.keyTakeaways.includes(demo.key), `${demo.title}: key idea`);
    assert.equal(demo.situation, lesson.decision.situation);
    assert.deepEqual([...demo.choices].map((c) => [c[0], c[1]]), lesson.decision.choices.map((c) => [c.text, c.feedback]));
    assert.ok(lesson.decision.choices[demo.best].best);
    const question = course.modules.flatMap((module) => module.quiz.questions).find((item) => item.question === demo.question);
    assert.deepEqual([...demo.options], question.options);
    assert.equal(demo.correct, question.correctIndex);
    assert.equal(demo.why, question.explanation);
  }
});
