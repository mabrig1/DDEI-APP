const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
for (const name of ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'ADMIN_NOTIFY_EMAIL', 'OPENROUTER_API_KEY', 'APPWRITE_API_KEY', 'MABRIG_GROWTH_SECRET', 'PROMOTER_CONVERSION_SECRET']) process.env[name] = '';

const app = require('../src/app');
const Affiliate = require('../src/models/Affiliate');
const RecruitmentApplication = require('../src/models/RecruitmentApplication');
const { trackingView } = require('../src/utils/applicationTracking');
const { asksStatus, findCourses } = require('../src/utils/siteGuideAgent');

let db, server, base;
before(async () => {
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (db) await db.stop();
});

async function call(method, url, body, token) {
  const response = await fetch(base + url, {
    method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}
const register = async (email) => (await call('POST', '/auth/register', { name: 'Ada Obi', email, password: 'long-password-1' })).body.token;
const work = (changes = {}) => ({
  fullName: 'Ada Obi', email: 'ada@example.com', phone: '+2348012345678', location: 'Nsukka', educationLevel: 'graduate', institution: 'UNN',
  role: 'web-development', skills: 'HTML, CSS and JavaScript', availability: '10-hours', workPreference: 'remote',
  motivation: 'I built my church website and I want to learn how teams work.', consent: true, ...changes,
});
const affiliate = {
  fullName: 'Ada Obi', phone: '+2348012345678', location: 'Nsukka, Enugu', background: 'graduate', isAdult: true, acceptTerms: true,
  promotionPlan: 'I will visit 10 traders in Ogige Market every week and share on WhatsApp.',
};

test('every kind of application gives the applicant a reference and shows progress', async () => {
  const token = await register('all@example.com');
  const training = await call('POST', '/applications', { fullName: 'Ada Obi', email: 'all@example.com', phone: '+2348012345678', country: 'Nigeria', track: 'Web Development', tier: 'tier2', motivation: 'I want to build sites.' }, token);
  const job = await call('POST', '/recruitment', work({ email: 'all@example.com' }), token);
  const partner = await call('POST', '/affiliates/apply', affiliate, token);
  for (const [result, prefix] of [[training, 'APP'], [job, 'JOB'], [partner, 'AFF']]) {
    assert.equal(result.status, 201, JSON.stringify(result.body));
    assert.match(result.body.tracking.reference, new RegExp(`^${prefix}-[2-9A-HJ-NP-Z]{8}$`));
    assert.equal(result.body.tracking.steps[0].state, 'done');
    assert.equal(result.body.emailSent, false, 'never says an email was sent when none was');
  }
  const mine = await call('GET', '/applications/all', null, token);
  assert.deepEqual(mine.body.applications.map((item) => item.kind).sort(), ['affiliate', 'course', 'work']);
  assert.equal((await call('GET', '/applications/all')).status, 401);
  assert.equal((await call('GET', '/affiliates/me', null, token)).body.affiliate.tracking.reference, partner.body.tracking.reference);
});

test('a guest can track with the reference and the right email only, and sees no private details', async () => {
  const { body } = await call('POST', '/recruitment', work({ email: 'guest@example.com' }));
  const { reference } = body.tracking;
  for (const attempt of [{ reference, email: 'other@example.com' }, { reference: 'JOB-22222222', email: 'guest@example.com' }, { reference: { $ne: null }, email: 'guest@example.com' }, {}]) {
    assert.equal((await call('POST', '/applications/track', attempt)).status, 404);
  }
  await RecruitmentApplication.updateOne({ reference }, { status: 'shortlisted', adminNotes: 'secret note' });
  const found = await call('POST', '/applications/track', { reference: ` ${reference.toLowerCase()} `, email: 'GUEST@example.com' });
  assert.equal(found.body.application.status, 'Shortlisted');
  assert.doesNotMatch(JSON.stringify(found.body), /secret note|\+234|guest@|church website/);
});

test('applications sent before references existed get one that stays the same', async () => {
  const token = await register('old@example.com');
  await call('POST', '/affiliates/apply', affiliate, token);
  await Affiliate.collection.updateOne({ email: 'old@example.com' }, { $unset: { reference: '' } });
  assert.equal((await Affiliate.findOne({ email: 'old@example.com' })).reference, undefined);
  const first = (await call('GET', '/applications/all', null, token)).body.applications[0].reference;
  const again = (await call('GET', '/applications/all', null, token)).body.applications[0].reference;
  assert.match(first, /^AFF-/);
  assert.equal(first, again);
});

test('every status an administrator can set has its own words for the applicant', () => {
  for (const [kind, model] of [['work', RecruitmentApplication], ['affiliate', Affiliate], ['course', require('../src/models/Application')]]) {
    for (const status of model.schema.path('status').enumValues) {
      assert.notEqual(trackingView(kind, { status, role: 'web-development', track: 'x', createdAt: new Date() }).status, 'In progress', `${kind}: ${status}`);
    }
  }
});

test('the guide answers "did you get my application?" from the record, never from a guess', async () => {
  const token = await register('ask@example.com');
  const none = await call('POST', '/help/chat', { message: 'Did you receive my application?' }, token);
  assert.equal(none.body.mode, 'record');
  assert.match(none.body.reply, /no application on your account/);
  const { body } = await call('POST', '/affiliates/apply', affiliate, token);
  const reply = (await call('POST', '/help/chat', { message: 'has my registration gone through' }, token)).body.reply;
  assert.ok(reply.includes(body.tracking.reference), reply);
  const stranger = await call('POST', '/help/chat', { message: `What is the status of ${body.tracking.reference}?`, reference: body.tracking.reference, email: 'wrong@example.com' });
  assert.doesNotMatch(stranger.body.reply, /Waiting for review/);
  for (const question of ['How do I apply?', 'How much does a course cost?', 'How do I become an affiliate?']) assert.equal(asksStatus(question), false, question);
});

test('without AI the guide and the answer check still help', async () => {
  const chat = await call('POST', '/help/chat', { message: 'I want to learn ethical hacking' });
  assert.equal(chat.body.mode, 'written');
  assert.equal(chat.body.actions[0].courseId, 'ethical-hacking-for-beginners');
  assert.equal(findCourses('sell clothes online')[0].id, 'ecommerce-and-dropshipping');
  assert.equal(findCourses('become a virtual assistant')[0].id, 'virtual-assistance');
  const tips = await call('POST', '/help/check', { form: 'affiliate', answer: 'I will tell people about it.' });
  assert.match(tips.body.reply, /Say where you will share/);
  assert.equal((await call('POST', '/help/check', { form: 'affiliate', answer: 'ok' })).status, 400);
  assert.equal((await call('POST', '/help/check', { form: 'constructor', answer: 'A long enough answer here.' })).status, 400);
  assert.equal((await call('POST', '/help/chat', { message: { a: 1 } })).status, 400);
});

test('the pages show the receipt instead of a small message', () => {
  const read = (name) => fs.readFileSync(path.join(__dirname, '../../frontend', name), 'utf8');
  for (const page of ['index.html', 'affiliates.html', 'applications.html']) assert.match(read(page), /src="\/applications\.js"/, page);
  assert.match(read('index.html'), /You have not applied for anything yet/);
  assert.match(read('affiliates.html'), /Your account is ready, but you have not applied yet/);
  assert.doesNotMatch(read('affiliates.html'), /We will email you/);
  assert.match(read('build.js'), /'applications\.html'/);
  assert.doesNotMatch(read('applications.js'), /innerHTML/, 'replies are added as text');
});
