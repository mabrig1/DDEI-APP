const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { after, before, beforeEach, test } = require('node:test');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
process.env.AGENTOS_SECRET = 'a'.repeat(40);
for (const name of ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'ADMIN_NOTIFY_EMAIL', 'OPENROUTER_API_KEY', 'APPWRITE_API_KEY', 'MABRIG_GROWTH_SECRET', 'PROMOTER_CONVERSION_SECRET']) process.env[name] = '';

const app = require('../src/app');
const Affiliate = require('../src/models/Affiliate');
const RecruitmentApplication = require('../src/models/RecruitmentApplication');
const TeamLead = require('../src/models/TeamLead');
const TeamReminder = require('../src/models/TeamReminder');
const User = require('../src/models/User');
const { ROLES, namedRole, publicRoles } = require('../src/data/roles');
const { periodsDue } = require('../src/controllers/teamReminderController');
const { addDays, endOf, mayReport, startOf, today } = require('../src/utils/team');

let db, server, base;
before(async () => {
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  await Promise.all([TeamReminder.init(), RecruitmentApplication.init()]);
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (db) await db.stop();
});
beforeEach(() => mongoose.connection.db.dropDatabase().then(() => TeamReminder.createIndexes()));

const call = async (path, { method = 'GET', body, userId, secret } = {}) => {
  const token = secret || (userId && jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET));
  const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  return { status: response.status, data: await response.json() };
};
const agentos = { secret: 'a'.repeat(40) };
const newUser = (name, email) => User.create({ name, email, password: 'long-password-1' });
const hire = (user, changes = {}) => RecruitmentApplication.create({
  applicant: user?._id || null, fullName: user?.name || 'Guest', email: user?.email || 'guest@example.com', phone: '+2348012345678', location: 'Nsukka',
  educationLevel: 'graduate', institution: 'UNN', role: 'learning-support', skills: 'Teaching and Excel', availability: '20-hours', workPreference: 'remote',
  motivation: 'I want to help learners finish their courses.', status: 'hired', consentAt: new Date(), ...changes,
});
const makeField = (user, changes = {}) => Affiliate.create({
  user: user._id, fullName: user.name, email: user.email, phone: '+2348012345678', location: 'Nsukka', background: 'graduate',
  promotionPlan: 'Visit traders every day', termsVersion: '1', termsAcceptedAt: new Date(), status: 'approved', fieldStartedAt: new Date('2026-01-01'), ...changes,
});
const pitch = { name: 'Mama Nkechi', contact: '08030000000', place: 'Ogige Market', product: 'hostrx-shop', pitch: 'Your customers can order on WhatsApp. How do they order now?' };

test('every role has duties, a way to judge the work, pay and limits', async () => {
  const { data } = await call('/recruitment/roles');
  assert.equal(data.roles.length, 8);
  for (const role of data.roles) {
    for (const key of ['duties', 'results', 'needs', 'mustNot']) assert.ok(role[key].length, `${role.id} ${key}`);
    assert.ok(role.pay && role.hours && role.reportsTo && role.apply);
    assert.equal(role.routine, undefined);
  }
  assert.equal(new Set(ROLES.flatMap((role) => Object.values(role.routine || {}).flat().map(({ id }) => id))).size, ROLES.flatMap((role) => Object.values(role.routine || {}).flat()).length);
  assert.match(publicRoles.find(({ id }) => id === 'field-marketer').pay, /₦50,000 salary/);
  assert.equal(namedRole('What does a field marketer do as an affiliate?').id, 'field-marketer');
  const { data: answer } = await call('/help/chat', { method: 'POST', body: { message: 'What are the duties of a field marketer?' } });
  assert.match(answer.reply, /Visit|visits/);
  assert.equal(answer.actions[0].href, '/roles.html');
});

test('weeks start on Monday, months end correctly and old reports are closed', () => {
  assert.equal(startOf('week', '2027-01-03'), '2026-12-28');
  assert.equal(endOf('month', '2027-02-01'), '2027-02-28');
  assert.equal(endOf('month', '2028-01-01'), '2028-01-31');
  assert.equal(mayReport('week', '2026-12-28', '2027-01-05'), true);
  assert.equal(mayReport('week', '2026-12-21', '2027-01-05'), false);
  assert.equal(mayReport('month', '2026-12-01', '2027-01-05'), true);
  assert.equal(mayReport('day', '2027-01-06', '2027-01-05'), false);
  assert.deepEqual(periodsDue('2027-01-12'), ['day']);
  assert.deepEqual(periodsDue('2027-01-29'), ['day', 'week', 'month']);
});

test('only people who hold a role now can open the dashboard', async () => {
  const user = await newUser('Ada Obi', 'ada@example.com');
  assert.equal((await call('/team/me')).status, 401);
  assert.equal((await call('/team/me', { userId: user._id })).status, 403);
  const job = await hire(user, { status: 'interview' });
  assert.equal((await call('/team/me', { userId: user._id })).status, 403);
  await job.updateOne({ status: 'hired' });
  assert.deepEqual((await call('/team/me', { userId: user._id })).data.roles.map(({ id }) => id), ['learning-support']);
  await job.updateOne({ status: 'not-selected' });
  assert.equal((await call('/team/leads', { method: 'POST', userId: user._id, body: pitch })).status, 403);
  const affiliate = await makeField(user);
  assert.equal((await call('/team/me', { userId: user._id })).data.confirmedSales.needed, 4);
  await affiliate.updateOne({ fieldEndedAt: new Date() });
  assert.equal((await call('/team/me', { userId: user._id })).status, 403);
});

test('someone hired without an account connects it with the reference and the same email', async () => {
  const job = await hire(null, { email: 'guest@example.com' });
  const stranger = await newUser('Stranger', 'other@example.com');
  assert.equal((await call('/team/claim', { method: 'POST', userId: stranger._id, body: { reference: job.reference } })).status, 404);
  const guest = await newUser('Guest', 'guest@example.com');
  assert.equal((await call('/team/claim', { method: 'POST', userId: guest._id, body: { reference: { $ne: null } } })).status, 404);
  assert.equal((await call('/team/claim', { method: 'POST', userId: guest._id, body: { reference: job.reference.toLowerCase() } })).status, 200);
  assert.equal((await call('/team/me', { userId: guest._id })).status, 200);
});

test('pitches, follow-ups and sales are counted from the records, once', async () => {
  const [ada, emeka] = [await newUser('Ada Obi', 'ada@example.com'), await newUser('Emeka Eze', 'emeka@example.com')];
  await makeField(ada); await makeField(emeka);
  const post = (path, body, who = ada) => call(path, { method: 'POST', userId: who._id, body });
  assert.equal((await post('/team/leads', { ...pitch, followUpOn: '2020-01-01' })).status, 400);
  const { data: made } = await post('/team/leads', { ...pitch, followUpOn: today() });
  assert.deepEqual([made.totals.day.pitch, made.totals.week.pitch, made.totals.month.won], [1, 1, 0]);
  assert.ok(made.tasks.duties.day.some((duty) => /Follow up with 1 person/.test(duty.text) && !duty.done));
  const path = `/team/leads/${made.lead.id}/follow-up`;
  assert.equal((await post(path, { note: 'Not mine', stage: 'won' }, emeka)).status, 409);
  const { data: won } = await post(path, { note: 'She paid in full.', stage: 'won', followUpOn: today() });
  assert.deepEqual([won.totals.day.followup, won.totals.day.won, won.lead.followUpOn], [1, 1, null]);
  assert.equal((await post(path, { note: 'Again', stage: 'won' })).status, 409);
  assert.equal((await call(`/team/leads/${made.lead.id}`, { method: 'DELETE', userId: emeka._id })).status, 404);
  assert.equal((await call('/team/me', { userId: emeka._id })).data.leads.length, 0);
});

test('reports are saved per day, week and month, and a draft uses only daily reports', async () => {
  const user = await newUser('Ada Obi', 'ada@example.com');
  await hire(user);
  const put = (body) => call('/team/reports', { method: 'PUT', userId: user._id, body });
  const week = startOf('week', today());
  assert.equal((await call('/team/draft', { method: 'POST', userId: user._id, body: { period: 'week', startsOn: week } })).status, 400);
  assert.equal((await put({ period: 'day', startsOn: today(), done: 'Helped learners', hours: 30 })).status, 400);
  assert.equal((await put({ period: 'day', startsOn: addDays(today(), 1), done: 'Helped learners' })).status, 400);
  await put({ period: 'day', startsOn: today(), done: 'Helped three learners', hours: 4, count: 3 });
  const { data } = await put({ period: 'day', startsOn: today(), done: 'Helped four learners', problems: 'Slow network', hours: 5, count: 4 });
  assert.deepEqual([data.totals.day.hours, data.totals.day.count, data.totals.day.daysReported], [5, 4, 1]);
  const { data: draft } = await call('/team/draft', { method: 'POST', userId: user._id, body: { period: 'week', startsOn: week } });
  assert.equal(draft.mode, 'written');
  assert.match(draft.done, /four learners/);
  assert.match(draft.problems, /Slow network/);
});

test('AgentOS reminds each working person once and sees finished and unfinished duties', async () => {
  const [ada, off] = [await newUser('Ada Obi', 'ada@example.com'), await newUser('Off Today', 'off@example.com')];
  await makeField(ada); await makeField(off);
  await TeamLead.create({ user: ada._id, name: 'Mama Nkechi', contact: '08030000000', product: 'hostrx-shop', pitch: 'A long enough pitch', followUpOn: today(), history: [{ on: today(), kind: 'pitch' }] });
  const { data: mine } = await call('/team/me', { userId: ada._id });
  const duty = mine.tasks.duties.day.find(({ id }) => id);
  assert.equal((await call('/team/duties', { method: 'PUT', userId: ada._id, body: { period: 'day', id: 'made-up', done: true } })).status, 400);
  const { data: ticked } = await call('/team/duties', { method: 'PUT', userId: ada._id, body: { period: 'day', id: duty.id, done: true } });
  assert.equal(ticked.tasks.duties.day.find(({ id }) => id === duty.id).done, true);
  await call('/team/duties', { method: 'PUT', userId: off._id, body: { off: true } });

  assert.equal((await call('/agentos/team')).status, 401);
  assert.equal((await call('/agentos/team/remind', { method: 'POST', userId: ada._id, body: { moment: 'evening' } })).status, 401);
  const sunday = new Date(today()).getUTCDay() === 0;
  const expected = sunday ? 0 : 1;
  assert.equal((await call('/agentos/team/remind', { method: 'POST', ...agentos, body: { moment: 'evening' } })).data.reminded, expected);
  assert.equal((await call('/agentos/team/remind', { method: 'POST', ...agentos, body: { moment: 'evening' } })).data.reminded, 0);
  assert.equal(await TeamReminder.countDocuments(), expected);
  if (!sunday) assert.match((await call('/team/me', { userId: ada._id })).data.reminder.title, /Ada, you finished 1 of/);

  const { data } = await call('/agentos/team', agentos);
  const person = data.people.find(({ name }) => name === 'Ada Obi');
  assert.ok(person.day.finished.includes(duty.text));
  assert.ok(person.day.unfinished.includes('Write today’s report'));
  assert.equal(person.followUpsDue, 1);
  assert.equal(data.people.find(({ name }) => name === 'Off Today').working, false);
  assert.doesNotMatch(JSON.stringify(data), /Nkechi|08030000000|@example/);
});
