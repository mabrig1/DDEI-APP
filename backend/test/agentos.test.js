const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
process.env.AGENTOS_SECRET = crypto.randomBytes(32).toString('hex');
for (const name of ['RESEND_API_KEY', 'PROMOTER_CONVERSION_SECRET', 'APPWRITE_API_KEY', 'MABRIG_GROWTH_SECRET']) process.env[name] = '';

const app = require('../src/app');
const Affiliate = require('../src/models/Affiliate');
const AffiliateCommission = require('../src/models/AffiliateCommission');
const RecruitmentApplication = require('../src/models/RecruitmentApplication');
const Subscription = require('../src/models/Subscription');
const { buildHelpReply } = require('../src/utils/helpBotEngine');

let db, server, base;
before(async () => {
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}/api/agentos`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (db) await db.stop();
});

async function call(method, url, body, secret = process.env.AGENTOS_SECRET) {
  const response = await fetch(base + url, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret}` },
    body: body && JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}
const daysAgo = (days) => new Date(Date.now() - days * 86400000);
const affiliate = (name, changes = {}) => Affiliate.create({
  user: new mongoose.Types.ObjectId(), fullName: name, email: `${name.toLowerCase()}@private.example`, phone: '+2348012345678',
  location: 'Nsukka', background: 'graduate', promotionPlan: 'I will visit traders in Ogige Market every week.', termsVersion: 'x', termsAcceptedAt: new Date(),
  payout: { bankName: 'SecretBank', accountName: name, accountNumber: '0123456789' }, adminNotes: 'internal note', ...changes,
});
const sale = (owner, changes = {}) => AffiliateCommission.create({
  affiliate: owner._id, referralCode: 'x', paymentReference: crypto.randomUUID(), source: 'HOSTRX', product: 'HostRx online shop',
  saleAmountNGN: 150000, ratePercent: 15, commissionNGN: 22500, soldAt: new Date(), ...changes,
});

test('the connection is closed without the right secret, or when none is set', async () => {
  assert.equal((await call('GET', '/programme', null, 'wrong')).status, 401);
  assert.equal((await call('PATCH', '/affiliates/x', { status: 'approved' }, '')).status, 401);
  const saved = process.env.AGENTOS_SECRET;
  for (const weak of ['', 'short']) {
    process.env.AGENTOS_SECRET = weak;
    assert.equal((await call('GET', '/programme', null, weak)).status, 401);
  }
  process.env.AGENTOS_SECRET = saved;
});

test('the programme shows what needs doing, without bank details, emails or notes', async () => {
  await affiliate('Pending', { wantsFieldRole: true });
  await affiliate('Quiet', { status: 'approved', referralCode: 'DDEI-00000001', approvedAt: daysAgo(40), wantsFieldRole: true });
  const seller = await affiliate('Seller', { status: 'approved', referralCode: 'DDEI-00000002', approvedAt: daysAgo(40), fieldStartedAt: daysAgo(35) });
  await sale(seller, { payableAt: daysAgo(1) });
  await sale(seller, { payableAt: new Date(Date.now() + 86400000) });
  await sale(seller, { status: 'void' });
  await Subscription.create({ plan: 'cinematic-special-edition', reference: 'a', amount: 10000, status: 'success' });
  await Subscription.create({ plan: 'sponsor-one', reference: 'b', amount: 50000, status: 'success' });
  await Subscription.create({ plan: 'cinematic-special-edition', reference: 'c', amount: 10000 });

  const { status, body } = await call('GET', '/programme');
  assert.equal(status, 200);
  assert.deepEqual(body.affiliates.counts, { pending: 1, approved: 2 });
  assert.deepEqual(body.affiliates.pending.map((row) => [row.fullName, row.wantsFieldRole]), [['Pending', true]]);
  assert.deepEqual(body.affiliates.quiet.map((row) => row.fullName), ['Quiet']);
  assert.deepEqual(body.affiliates.fieldCandidates.map((row) => row.fullName), ['Quiet']);
  assert.deepEqual([body.affiliates.owedNGN, body.affiliates.readyNGN], [45000, 22500]);
  assert.deepEqual(body.fieldMarketers.map((row) => [row.fullName, row.salesThisMonth]), [['Seller', 2]]);
  assert.deepEqual(body.sales, {
    ddeiAll: { sales: 1, amountNGN: 10000 }, ddeiReferred: { sales: 0, amountNGN: 0 }, hostrxReferred: { sales: 2, amountNGN: 300000 },
  });
  // Affiliates are never presented as employment.
  assert.deepEqual(body.placements, { salariedJobs: 0, contracts: 0, traineeships: 0 });
  assert.doesNotMatch(JSON.stringify(body), /SecretBank|0123456789|private\.example|internal note|referralCode/);
});

test('decisions change the status only, and answer without the record', async () => {
  const applicant = await affiliate('Applicant');
  const url = `/affiliates/${applicant._id}`;
  assert.equal((await call('PUT', `${url}/field-role`, { active: true })).status, 409);
  const approved = await call('PATCH', url, { status: 'approved', adminNotes: 'overwritten' });
  assert.deepEqual([approved.status, Object.keys(approved.body)], [200, ['ok', 'emailSent']]);
  const saved = await Affiliate.findById(applicant._id);
  assert.match(saved.referralCode, /^DDEI-/);
  assert.equal(saved.adminNotes, 'internal note');
  assert.equal((await call('PUT', `${url}/field-role`, { active: true })).status, 200);
  assert.equal((await call('PATCH', url, { status: 'owner' })).status, 400);

  const application = await RecruitmentApplication.create({
    fullName: 'Ngozi', email: 'ngozi@private.example', phone: '+2348012345678', location: 'Enugu', educationLevel: 'graduate', institution: 'UNN',
    role: 'sales-partnerships', skills: 'Selling and follow-up', availability: '20-hours', workPreference: 'hybrid', motivation: 'I want to help traders in my town sell online.', consentAt: new Date(),
  });
  assert.equal((await call('GET', '/programme')).body.recruitment.open.length, 1);
  assert.equal((await call('PATCH', `/recruitment/${application._id}`, { status: 'shortlisted' })).status, 200);
  assert.equal((await call('PATCH', `/recruitment/${application._id}`, { status: 'king' })).status, 400);
  await call('PATCH', `/recruitment/${application._id}`, { status: 'not-selected' });
  assert.equal((await call('GET', '/programme')).body.recruitment.open.length, 0);
  // Money stays in the DDEI admin.
  assert.equal((await call('POST', `${url}/payouts`, { amountNGN: 1, payoutReference: 'x' })).status, 404);
});

test('business owners are sent to HostRx and SupplyHQ, and learners to the courses', () => {
  for (const question of ['Can you build a website for my shop?', 'I need an online shop', 'what is HostRx']) assert.match(buildHelpReply(question), /hostrx\.online.*supplyhq\.online/s, question);
  for (const question of ['I want to learn to build a website', 'How do I create an online store?', 'website course price']) assert.doesNotMatch(buildHelpReply(question), /hostrx\.online/, question);
  const page = fs.readFileSync(path.join(__dirname, '../../frontend/index.html'), 'utf8');
  assert.match(page, /id="for-business"[\s\S]*https:\/\/hostrx\.online\/[\s\S]*https:\/\/supplyhq\.online\/sell\.html/);
});
