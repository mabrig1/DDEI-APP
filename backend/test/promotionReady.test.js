const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { rateLimit } = require('../src/middleware/security');
const { cleanTrafficSource } = require('../src/utils/validation');
const { buildReply } = require('../src/utils/advisorEngine');
const { buildHelpReply } = require('../src/utils/helpBotEngine');
const { SKILLS } = require('../src/data/skills');
const { COURSES } = require('../src/data/courseCatalog');

const FRONTEND = path.join(__dirname, '../../frontend');

function send(limit, req) {
  let status = 200;
  const res = { setHeader() {}, status(code) { status = code; return this; }, json() {} };
  limit({ ip: '102.89.0.1', ...req }, res, () => {});
  return status;
}

test('one person hitting a limit does not block others on the same mobile network', () => {
  const limit = rateLimit({ max: 2, namespace: 'test-shared-ip', by: (req) => req.body.email });
  for (let i = 0; i < 2; i += 1) assert.equal(send(limit, { body: { email: 'ada@example.com' } }), 200);
  assert.equal(send(limit, { body: { email: ' ADA@example.com ' } }), 429);
  assert.equal(send(limit, { body: { email: 'bola@example.com' } }), 200);
  assert.equal(send(limit, { body: {} }), 200);
});

test('traffic sources are stored short and plain', () => {
  assert.equal(cleanTrafficSource('WhatsApp/January'), 'whatsapp/january');
  assert.equal(cleanTrafficSource('<img onerror=1>'), 'img onerror1');
  assert.equal(cleanTrafficSource('x'.repeat(500)).length, 80);
  for (const bad of [undefined, null, {}, ['a'], '<>']) assert.equal(cleanTrafficSource(bad), null);
});

test('the assistants answer about every skill and never quote an income', () => {
  const questions = ['how much can I earn?', 'which skill pays best?', 'what salary will I get', 'what is ddei', 'no experience', ...SKILLS.map((s) => `Tell me about ${s.name}`)];
  for (const question of questions) {
    for (const reply of [buildReply(question, [1]), buildHelpReply(question, [1])]) assert.doesNotMatch(reply, /\$\d|in dollars|dollar-paying|undefined/i, question);
  }
  assert.match(buildHelpReply('how much can I earn?'), /do not promise an income/);
  assert.match(buildHelpReply('how much is a course?'), /₦/);
});

test('public pages and course descriptions make no income claims', () => {
  const claims = /in dollars|dollar opportunit|dollar-paying|beginner-to-earner|job-ready|get paid\.|lands paying/i;
  for (const page of ['index.html', 'links.html', 'earn-online.html', 'affiliates.html']) assert.doesNotMatch(fs.readFileSync(path.join(FRONTEND, page), 'utf8'), claims, page);
  for (const course of COURSES) assert.doesNotMatch(`${course.title} ${course.description} ${course.category}`, claims, course.id);
});

test('a shared course link shows that course and its own picture', () => {
  execFileSync(process.execPath, ['build.js'], { cwd: FRONTEND, stdio: 'ignore' });
  for (const course of COURSES.filter((c) => c.collection === 'master-2027')) {
    const html = fs.readFileSync(path.join(FRONTEND, 'dist/course', `${course.id}.html`), 'utf8');
    assert.ok(html.includes(`og:image" content="https://ddei.online/share/${course.id}.jpg"`), course.id);
    assert.ok(html.includes(course.title.split(':')[0]), course.id);
    assert.ok(fs.statSync(path.join(FRONTEND, 'dist/share', `${course.id}.jpg`)).size < 300 * 1024, 'WhatsApp ignores large pictures');
  }
  assert.match(fs.readFileSync(path.join(FRONTEND, 'dist/robots.txt'), 'utf8'), /sitemap\.xml/);
});
