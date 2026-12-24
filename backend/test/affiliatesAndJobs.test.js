const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
process.env.PAYSTACK_SECRET_KEY = 'sk_test_no_network';
process.env.HOSTRX_SALES_SECRET = crypto.randomBytes(32).toString('hex');
for (const name of ['RESEND_API_KEY', 'PROMOTER_CONVERSION_SECRET', 'APPWRITE_API_KEY', 'MABRIG_GROWTH_SECRET']) process.env[name] = '';

const app = require('../src/app');
const Affiliate = require('../src/models/Affiliate');
const AffiliateClick = require('../src/models/AffiliateClick');
const AffiliateCommission = require('../src/models/AffiliateCommission');
const Opportunity = require('../src/models/Opportunity');
const Placement = require('../src/models/Placement');
const SalaryPayment = require('../src/models/SalaryPayment');
const Subscription = require('../src/models/Subscription');
const User = require('../src/models/User');
const { commissionRateFor, previousMonthRange } = require('../src/utils/affiliates');
const { fieldRecords } = require('../src/utils/fieldMarketers');
const { buildHelpReply } = require('../src/utils/helpBotEngine');

const webDir = path.join(__dirname, '../../frontend');
const adminToken = () => jwt.sign({ sub: 'admin', isAdmin: true }, process.env.JWT_SECRET);
const tokenFor = (user) => jwt.sign({ sub: String(user._id) }, process.env.JWT_SECRET);
let db, server, base, serial = 0;

before(async () => {
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  await Promise.all([Affiliate, AffiliateClick, AffiliateCommission, SalaryPayment].map((model) => model.init()));
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (db) await db.stop();
});
beforeEach(() => Promise.all([Affiliate, AffiliateClick, AffiliateCommission, Opportunity, Placement, SalaryPayment, Subscription, User].map((model) => model.deleteMany({}))));

// Each call comes from its own address so the rate limits do not interfere.
async function call(method, url, { token, body, headers = {}, raw } = {}) {
  serial += 1;
  const response = await fetch(base + url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Forwarded-For': `10.${(serial >> 16) & 255}.${(serial >> 8) & 255}.${serial & 255}`,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: raw || (body && JSON.stringify(body)),
  });
  return { status: response.status, body: await response.json() };
}
const admin = (method, url, body) => call(method, url, { token: adminToken(), body });
const createUser = (name) => User.create({ name, email: `${name.toLowerCase()}@example.com`, password: 'Password12345' });
const application = (changes = {}) => ({
  fullName: 'Ada Graduate', phone: '+2348012345678', location: 'Ibadan, Oyo', background: 'graduate',
  institution: 'University of Ibadan', promotionPlan: 'I will share the courses with my alumni WhatsApp groups.',
  isAdult: true, acceptTerms: true, ...changes,
});
async function approvedAffiliate(name = 'Ada') {
  const user = await createUser(name);
  assert.equal((await call('POST', '/api/affiliates/apply', { token: tokenFor(user), body: application() })).status, 201);
  const pending = await Affiliate.findOne({ user: user._id });
  const result = await admin('PATCH', `/api/admin/affiliates/${pending._id}`, { status: 'approved' });
  assert.equal(result.status, 200);
  return { user, affiliate: result.body.affiliate };
}
/** Pay through the signed Paystack webhook, the same way production does. */
async function pay(user, referralCode, { plan = 'cinematic-special-edition', amount = 10000, times = 1 } = {}) {
  const reference = `dsb_${crypto.randomBytes(8).toString('hex')}`;
  await Subscription.create({ user: user._id, customerEmail: user.email, plan, amount, reference, referralCode });
  const raw = JSON.stringify({ event: 'charge.success', data: { id: 1, reference, status: 'success', amount: amount * 100, currency: 'NGN', paid_at: new Date().toISOString() } });
  const signature = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY).update(raw).digest('hex');
  for (let i = 0; i < times; i += 1) {
    assert.equal((await call('POST', '/api/payments/webhook', { raw, headers: { 'x-paystack-signature': signature } })).status, 200);
  }
  return reference;
}
/** Send a signed Paystack webhook. */
async function webhook(event) {
  const raw = JSON.stringify(event);
  const signature = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY).update(raw).digest('hex');
  assert.equal((await call('POST', '/api/payments/webhook', { raw, headers: { 'x-paystack-signature': signature } })).status, 200);
}
const endHold = () => AffiliateCommission.updateMany({}, { payableAt: new Date(Date.now() - 1000) });
const listing = (changes = {}) => ({
  title: 'Junior Designer', employer: 'Example Studio Ltd', description: 'Design social media graphics.', skillId: 'ui-ux-design',
  engagementType: 'full-time', pay: '₦150,000 a month', paidWorkConfirmed: true, location: 'Lagos', applyUrl: 'https://example.com/apply',
  closesAt: new Date(Date.now() + 7 * 86400000).toISOString(), verificationNote: 'CAC record checked and hiring manager called.', status: 'published', ...changes,
});

test('a graduate of any university can apply, and gets a link only after approval', async () => {
  const user = await createUser('Bola');
  const token = tokenFor(user);
  assert.equal((await call('POST', '/api/affiliates/apply', { body: application() })).status, 401);
  for (const bad of [{ acceptTerms: false }, { isAdult: false }, { background: 'unn-student' }, { promotionPlan: 'short' }]) {
    assert.equal((await call('POST', '/api/affiliates/apply', { token, body: application(bad) })).status, 400, JSON.stringify(bad));
  }
  assert.equal((await call('POST', '/api/affiliates/apply', { token, body: application({ status: 'approved', referralCode: 'DDEI-MINE' }) })).status, 201);
  let mine = (await call('GET', '/api/affiliates/me', { token })).body.affiliate;
  assert.equal(mine.status, 'pending');
  assert.deepEqual([mine.referralCode, mine.links], [null, []]);
  assert.equal((await call('POST', '/api/affiliates/apply', { token, body: application() })).status, 409);

  // A second pending applicant must not clash on the missing referral code.
  assert.equal((await call('POST', '/api/affiliates/apply', { token: tokenFor(await createUser('Chidi')), body: application() })).status, 201);

  const record = await Affiliate.findOne({ user: user._id });
  assert.equal((await call('PATCH', `/api/admin/affiliates/${record._id}`, { token, body: { status: 'approved' } })).status, 403);
  assert.equal((await admin('PATCH', `/api/admin/affiliates/${record._id}`, { status: 'approved' })).status, 200);
  mine = (await call('GET', '/api/affiliates/me', { token })).body.affiliate;
  assert.match(mine.referralCode, /^DDEI-[0-9A-F]{8}$/);
  assert.deepEqual(mine.links.map((link) => link.url), [`https://ddei.online/?ref=${mine.referralCode}`, `https://hostrx.online/?ref=${mine.referralCode}`]);
  for (const link of mine.links) assert.match(link.shareText, /I earn a commission/);
});

test('a rejected applicant can apply again', async () => {
  const user = await createUser('Dayo');
  const token = tokenFor(user);
  await call('POST', '/api/affiliates/apply', { token, body: application() });
  const record = await Affiliate.findOne({ user: user._id });
  await admin('PATCH', `/api/admin/affiliates/${record._id}`, { status: 'rejected' });
  assert.equal((await call('POST', '/api/affiliates/apply', { token, body: application() })).status, 201);
  assert.equal((await Affiliate.findOne({ user: user._id })).status, 'pending');
});

test('a confirmed sale earns 15% once, even when Paystack repeats the webhook', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const reference = await pay(await createUser('Buyer'), affiliate.referralCode, { times: 3 });
  const rows = await AffiliateCommission.find();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].paymentReference, reference);
  assert.equal(rows[0].commissionNGN, 1500);
  assert.ok((await Subscription.findOne({ reference })).promoterConversionReportedAt);
  const mine = (await call('GET', '/api/affiliates/me', { token: tokenFor(user) })).body;
  assert.deepEqual([mine.affiliate.sales, mine.affiliate.owedNGN, mine.affiliate.paidNGN], [1, 1500, 0]);
  assert.equal(JSON.stringify(mine).includes('buyer@example.com'), false);
});

test('own purchases, sponsorships and suspended affiliates earn nothing', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const buyer = await createUser('Buyer');
  await pay(user, affiliate.referralCode);
  await pay(buyer, affiliate.referralCode, { plan: 'sponsor-starter' });
  await admin('PATCH', `/api/admin/affiliates/${affiliate._id}`, { status: 'suspended' });
  await pay(buyer, affiliate.referralCode);
  assert.equal(await AffiliateCommission.countDocuments(), 0);
});

test('older UNN codes are left for the academic service', async () => {
  const reference = await pay(await createUser('Buyer'), 'UNN-ABCD1234');
  assert.equal(await AffiliateCommission.countDocuments(), 0);
  // Not marked as reported: the external service has not accepted it.
  assert.equal((await Subscription.findOne({ reference })).promoterConversionReportedAt, null);
});

test('the rate is 20% only after a calendar month with 10 sales that were not cancelled', async () => {
  const affiliate = new mongoose.Types.ObjectId();
  const now = new Date('2027-03-15T12:00:00Z');
  const { start, end } = previousMonthRange(now);
  assert.deepEqual([start.toISOString(), end.toISOString()], ['2027-01-31T23:00:00.000Z', '2027-02-28T23:00:00.000Z']);
  assert.equal(previousMonthRange(new Date('2026-12-31T23:30:00Z')).end.toISOString(), '2026-12-31T23:00:00.000Z');
  const sale = (n, changes = {}) => ({ affiliate, referralCode: 'DDEI-X', paymentReference: `r${n}`, product: 'Course', saleAmountNGN: 10000, ratePercent: 15, commissionNGN: 1500, soldAt: new Date('2027-02-10'), ...changes });
  await AffiliateCommission.create([...Array(9).keys()].map((n) => sale(n)));
  await AffiliateCommission.create([sale(20, { status: 'void' }), sale(21, { soldAt: now })]);
  assert.equal(await commissionRateFor(affiliate, now), 15);
  await AffiliateCommission.create(sale(22));
  assert.equal(await commissionRateFor(affiliate, now), 20);
});

test('a payout settles exactly the amount sent, and paid commission cannot be cancelled', async () => {
  const { affiliate } = await approvedAffiliate();
  const buyer = await createUser('Buyer');
  const url = `/api/admin/affiliates/${affiliate._id}`;
  await pay(buyer, affiliate.referralCode);
  await pay(buyer, affiliate.referralCode, { plan: 'premium-monthly', amount: 2000 });
  await pay(buyer, affiliate.referralCode, { plan: 'premium-monthly', amount: 2000 });
  // Nothing can be paid out during the 14-day hold.
  assert.equal((await admin('POST', `${url}/payouts`, { payoutReference: 'TRF1', amountNGN: 2100 })).status, 409);
  await endHold();
  const sales = (await admin('GET', `${url}/commissions`)).body.commissions;
  assert.equal((await admin('POST', `/api/admin/affiliate-commissions/${sales[0].id}/void`, {})).status, 400);
  assert.equal((await admin('POST', `/api/admin/affiliate-commissions/${sales[0].id}/void`, { reason: 'Refunded' })).status, 200);
  assert.equal((await admin('POST', `${url}/payouts`, { payoutReference: 'TRF1', amountNGN: 2100 })).status, 409);
  assert.equal((await admin('POST', `${url}/payouts`, { payoutReference: 'TRF1', amountNGN: 1800 })).status, 200);
  assert.equal((await admin('POST', `${url}/payouts`, { payoutReference: 'TRF1', amountNGN: 1800 })).status, 409);
  assert.equal((await admin('POST', `/api/admin/affiliate-commissions/${sales[1].id}/void`, { reason: 'Late' })).status, 409);
  const [row] = (await admin('GET', '/api/admin/affiliates')).body.affiliates;
  assert.deepEqual([row.sales, row.owedNGN, row.paidNGN], [2, 0, 1800]);
});

test('commission is held for 14 days, then only the held part stays back', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const buyer = await createUser('Buyer');
  const first = await pay(buyer, affiliate.referralCode);
  const mine = async () => (await call('GET', '/api/affiliates/me', { token: tokenFor(user) })).body.affiliate;
  assert.deepEqual([(await mine()).owedNGN, (await mine()).readyNGN], [1500, 0]);
  const row = await AffiliateCommission.findOne({ paymentReference: first });
  assert.equal(row.payableAt - row.soldAt, 14 * 86400000);
  await endHold();
  await pay(buyer, affiliate.referralCode, { plan: 'premium-monthly', amount: 2000 });
  assert.deepEqual([(await mine()).owedNGN, (await mine()).readyNGN], [1800, 1500]);
  const paid = await admin('POST', `/api/admin/affiliates/${affiliate._id}/payouts`, { payoutReference: 'TRF1', amountNGN: 1500 });
  assert.deepEqual([paid.status, paid.body.settledSales], [200, 1]);
  assert.deepEqual([(await mine()).owedNGN, (await mine()).paidNGN], [300, 1500]);
});

test('a full Paystack refund cancels that sale only, and never one already paid out', async () => {
  const { affiliate } = await approvedAffiliate();
  const buyer = await createUser('Buyer');
  const [kept, partial, refunded, settled] = [await pay(buyer, affiliate.referralCode), await pay(buyer, affiliate.referralCode), await pay(buyer, affiliate.referralCode), await pay(buyer, affiliate.referralCode)];
  await AffiliateCommission.updateOne({ paymentReference: settled }, { status: 'paid' });
  const refund = (reference, naira) => webhook({ event: 'refund.processed', data: { status: 'processed', transaction_reference: reference, amount: String(naira * 100), currency: 'NGN' } });
  await refund(partial, 4000);
  await refund(refunded, 10000);
  await refund(settled, 10000);
  const status = async (paymentReference) => (await AffiliateCommission.findOne({ paymentReference })).status;
  assert.deepEqual(await Promise.all([kept, partial, refunded, settled].map(status)), ['owed', 'owed', 'void', 'paid']);
});

test('payment details need the password and are shown only in part', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const token = tokenFor(user);
  const details = { bankName: 'Example Bank', accountName: 'Ada Graduate', accountNumber: '0123456789', password: 'Password12345' };
  const save = (changes, as = token) => call('PUT', '/api/affiliates/payout-details', { token: as, body: { ...details, ...changes } });
  assert.equal((await save({ accountNumber: '12345' })).status, 400);
  assert.equal((await save({ password: 'wrong' })).status, 403);
  assert.equal((await save({ password: { $ne: null } })).status, 403);
  assert.equal((await save({}, tokenFor(await createUser('Stranger')))).status, 404);
  assert.equal((await save({})).status, 200);
  const mine = (await call('GET', '/api/affiliates/me', { token })).body;
  assert.deepEqual(mine.affiliate.payout, { bankName: 'Example Bank', accountEnding: '6789' });
  assert.equal(JSON.stringify(mine).includes('0123456789'), false);
  const [row] = (await admin('GET', '/api/admin/affiliates')).body.affiliates;
  assert.equal(row._id, String(affiliate._id));
  assert.equal(row.payout.accountNumber, '0123456789');
});

test('HostRx can report a paid order once, with the shared secret', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const hash = (email) => crypto.createHash('sha256').update(email).digest('hex');
  const sale = (changes = {}) => ({ referralCode: affiliate.referralCode, reference: `hostrx-${crypto.randomUUID()}`, product: 'HostRx online shop', amountNGN: 85000, soldAt: new Date().toISOString(), buyerEmailHash: hash('trader@example.com'), ...changes });
  const report = (body, secret = process.env.HOSTRX_SALES_SECRET) => call('POST', '/api/affiliates/hostrx-sales', { body, headers: { Authorization: `Bearer ${secret}` } });
  assert.equal((await report(sale(), 'wrong')).status, 401);
  assert.equal((await call('POST', '/api/affiliates/hostrx-sales', { body: sale() })).status, 401);
  const secret = process.env.HOSTRX_SALES_SECRET;
  process.env.HOSTRX_SALES_SECRET = '';
  assert.equal((await report(sale(), '')).status, 401);
  process.env.HOSTRX_SALES_SECRET = secret;
  for (const bad of [{ amountNGN: 0 }, { amountNGN: '85000' }, { amountNGN: 1.5 }, { reference: 'dsb_1' }, { soldAt: '2999-01-01' }, { soldAt: 'soon' }, { referralCode: 'UNN-1' }, { buyerEmailHash: 'trader@example.com' }]) {
    assert.equal((await report(sale(bad))).status, 400, JSON.stringify(bad));
  }
  const order = sale();
  assert.deepEqual((await report(order)).body, { result: 'credited' });
  assert.deepEqual((await report(order)).body, { result: 'credited' });
  assert.deepEqual((await report(sale({ buyerEmailHash: hash(user.email) }))).body, { result: 'own-purchase' });
  assert.deepEqual((await report(sale({ referralCode: 'DDEI-UNKNOWN' }))).body, { result: 'not-active' });
  const rows = await AffiliateCommission.find();
  assert.deepEqual(rows.map((row) => [row.source, row.commissionNGN]), [['HOSTRX', 12750]]);

  await call('POST', '/api/affiliates/click', { body: { referralCode: affiliate.referralCode, sessionId: 'x', product: 'HOSTRX' } });
  const { links } = (await call('GET', '/api/affiliates/me', { token: tokenFor(user) })).body.affiliate;
  assert.deepEqual(links.map((link) => [link.source, link.visits, link.sales]), [['DDEI', 0, 0], ['HOSTRX', 1, 1]]);
});

test('field marketers earn a salary for each finished month with 4 shop sales, on top of commission', async () => {
  const { user, affiliate } = await approvedAffiliate();
  const url = `/api/admin/affiliates/${affiliate._id}`;
  const month = (soldAt) => new Date(soldAt.getTime() + 3600000).toISOString().slice(0, 7);
  const { start } = previousMonthRange(new Date());
  const lastMonth = month(start);
  const sell = (soldAt, saleAmountNGN = 150000, extra = {}) => AffiliateCommission.create({ affiliate: affiliate._id, referralCode: affiliate.referralCode, paymentReference: crypto.randomUUID(), source: 'HOSTRX', product: 'HostRx online shop', saleAmountNGN, ratePercent: 15, commissionNGN: saleAmountNGN * 0.15, soldAt, ...extra });
  const field = async () => (await call('GET', '/api/affiliates/me', { token: tokenFor(user) })).body.field;
  const pay = (body) => admin('POST', `${url}/salaries`, { month: lastMonth, payoutReference: 'SAL1', ...body });

  assert.equal(await field(), null);
  assert.equal((await call('PUT', `${url}/field-role`, { token: tokenFor(user), body: { active: true } })).status, 403);
  assert.equal((await admin('PUT', `${url}/field-role`, { active: true })).status, 200);
  assert.equal((await admin('PUT', `${url}/field-role`, { active: true })).status, 409);
  await Affiliate.updateOne({ _id: affiliate._id }, { fieldStartedAt: start });

  // None of these count: too early, too small, a course, refunded.
  await sell(new Date(start - 1000));
  await sell(start, 40000);
  await sell(start, 150000, { source: 'DDEI' });
  await sell(start, 150000, { status: 'void' });
  for (let i = 0; i < 3; i += 1) await sell(start);
  assert.deepEqual((await field()).salaries, []);
  assert.equal((await pay()).status, 409);

  await sell(start);
  await sell(new Date());
  assert.deepEqual([(await field()).salesThisMonth, (await field()).salaries], [1, [{ month: lastMonth, sales: 4, amountNGN: 50000, status: 'due' }]]);
  assert.equal((await pay({ payoutReference: '' })).status, 400);
  assert.equal((await pay({ month: month(new Date()) })).status, 409);
  // Ending the role keeps the salary already earned, and it must be paid before a restart.
  assert.equal((await admin('PUT', `${url}/field-role`, { active: false })).status, 200);
  assert.equal((await admin('PUT', `${url}/field-role`, { active: true })).status, 409);
  const twice = await Promise.all([pay(), pay()]);
  assert.deepEqual(twice.map((result) => result.status).sort(), [200, 409]);
  assert.deepEqual((await field()).salaries.map((row) => [row.month, row.amountNGN, row.status]), [[lastMonth, 50000, 'paid']]);
  assert.equal((await admin('PUT', `${url}/field-role`, { active: true })).status, 200);

  // Commission is untouched, and nobody is counted as employed without a placement record.
  assert.equal((await AffiliateCommission.countDocuments({ status: 'paid' })), 0);
  assert.equal(await Placement.countDocuments(), 0);
});

test('salary months follow Nigerian time, and the running month is never due', async () => {
  const { affiliate } = await approvedAffiliate();
  const row = { ...affiliate, fieldStartedAt: new Date('2027-01-01'), fieldEndedAt: null };
  for (let i = 0; i < 4; i += 1) {
    await AffiliateCommission.create({ affiliate: affiliate._id, referralCode: 'x', paymentReference: `r${i}`, source: 'HOSTRX', product: 'HostRx online shop', saleAmountNGN: 150000, ratePercent: 15, commissionNGN: 22500, soldAt: new Date('2027-01-31T23:30:00Z') });
  }
  const at = async (now) => (await fieldRecords([row], new Date(now))).get(String(affiliate._id));
  assert.deepEqual([(await at('2027-02-10')).salesThisMonth, (await at('2027-02-10')).salaries.length], [4, 0]);
  assert.deepEqual((await at('2027-03-01')).salaries.map((salary) => salary.month), ['2027-02']);
});

test('HostRx pages may record visits and call nothing else', async () => {
  process.env.CLIENT_ORIGIN = 'https://ddei.online';
  try {
    const preflight = async (url, origin) => (await fetch(base + url, { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } })).headers.get('access-control-allow-origin');
    assert.equal(await preflight('/api/affiliates/click', 'https://hostrx.online'), 'https://hostrx.online');
    assert.equal(await preflight('/api/affiliates/click', 'https://ddei.online'), 'https://ddei.online');
    assert.equal(await preflight('/api/affiliates/click', 'https://evil.example'), null);
    assert.equal(await preflight('/api/affiliates/payout-details', 'https://hostrx.online'), null);
  } finally {
    delete process.env.CLIENT_ORIGIN;
  }
});

test('visits count once per session per day, and unknown codes get the same answer', async () => {
  const { affiliate } = await approvedAffiliate();
  const click = (referralCode, sessionId) => call('POST', '/api/affiliates/click', { body: { referralCode, sessionId } });
  await Promise.all([click(affiliate.referralCode, 'one'), click(affiliate.referralCode, 'one'), click(affiliate.referralCode.toLowerCase(), 'two')]);
  assert.equal(await AffiliateClick.countDocuments(), 2);
  assert.deepEqual(await click('DDEI-UNKNOWN', 'one'), await click(affiliate.referralCode, 'one'));
});

test('only complete, checked, paid and open vacancies reach the public list', async () => {
  assert.deepEqual((await call('GET', '/api/opportunities')).body.opportunities, []);
  const invalid = [{ verificationNote: '' }, { paidWorkConfirmed: false }, { pay: '' }, { applyUrl: '' }, { closesAt: '2020-01-01' },
    { closesAt: '' }, { closesAt: 'soon' }, { engagementType: 'commission' }, { applyUrl: 'javascript:alert(1)' }, { location: '' }];
  for (const changes of invalid) {
    assert.equal((await admin('POST', '/api/admin/opportunities', listing(changes))).status, 400, JSON.stringify(changes));
  }
  assert.equal((await call('POST', '/api/admin/opportunities', { body: listing() })).status, 401);
  assert.equal((await admin('POST', '/api/admin/opportunities', { title: 'Draft', employer: 'Someone', status: 'draft' })).status, 201);
  const { opportunity } = (await admin('POST', '/api/admin/opportunities', listing())).body;

  const shown = (await call('GET', '/api/opportunities')).body.opportunities;
  assert.equal(shown.length, 1);
  assert.equal(shown[0].title, 'Junior Designer');
  assert.equal('verificationNote' in shown[0], false);
  assert.equal((await call('GET', '/api/opportunities?skillId=content-writing')).body.opportunities.length, 0);

  assert.equal((await admin('PATCH', `/api/admin/opportunities/${opportunity._id}`, { pay: '' })).status, 400);
  await Opportunity.updateOne({ _id: opportunity._id }, { closesAt: new Date(Date.now() - 1000) });
  assert.equal((await call('GET', '/api/opportunities')).body.opportunities.length, 0);
});

test('partner figures keep affiliates out of employment and count each person once', async () => {
  const { affiliate } = await approvedAffiliate();
  await pay(await createUser('Buyer'), affiliate.referralCode);
  await endHold();
  await admin('POST', `/api/admin/affiliates/${affiliate._id}/payouts`, { payoutReference: 'TRF', amountNGN: 1500 });
  const placement = (changes = {}) => ({ participantName: 'Ngozi', participantEmail: 'ngozi@example.com', employer: 'Example Ltd', jobTitle: 'Writer',
    engagementType: 'full-time', startedAt: '2026-05-03', evidence: 'Offer letter dated 1 May 2026', consent: true, ...changes });
  for (const changes of [{ engagementType: 'commission' }, { evidence: '' }, { consent: false }, { startedAt: '2999-01-01' }]) {
    assert.equal((await admin('POST', '/api/admin/placements', placement(changes))).status, 400, JSON.stringify(changes));
  }
  for (const changes of [{}, { engagementType: 'part-time', employer: 'Second Ltd' }, { engagementType: 'internship', participantEmail: 'emeka@example.com' }]) {
    assert.equal((await admin('POST', '/api/admin/placements', placement(changes))).status, 201);
  }
  const { body } = await call('GET', '/api/partners/impact');
  assert.deepEqual(body.employment, { salariedJobs: 1, contracts: 0, traineeships: 1 });
  assert.deepEqual(body.affiliates, { activeAffiliates: 1, commissionPaidNGN: 1500 });
  assert.equal(JSON.stringify(body).includes('ngozi'), false);
});

test('public pages and assistants no longer present sample jobs as real', () => {
  const home = fs.readFileSync(path.join(webDir, 'index.html'), 'utf8');
  assert.doesNotMatch(home, /Real Global Gigs|Sample opportunities|Priority opportunity matching/i);
  assert.match(home, /affiliates\.html/);
  assert.doesNotMatch(buildHelpReply('Can you get me a job?'), /real clients|sample/i);
  assert.match(buildHelpReply('How do I become an affiliate?'), /not a salaried job/i);
  const affiliatePage = fs.readFileSync(path.join(webDir, 'affiliates.html'), 'utf8');
  assert.match(affiliatePage, /not a salaried job/i);
  for (const [, source] of affiliatePage.matchAll(/<script>([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new vm.Script(source));
});

test('the referral script sends each code to the service that issued it', async () => {
  const source = fs.readFileSync(path.join(webDir, 'promoter-referral.js'), 'utf8');
  const visit = (code) => {
    const requests = [];
    const store = new Map();
    const window = { location: { search: `?ref=${code}`, pathname: '/', hostname: 'ddei.online' }, fetch() {}, DSB_API_BASE_URL: 'https://api.ddei.online' };
    vm.runInNewContext(source, { window, URLSearchParams, localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
      fetch: (url) => { requests.push(url); return Promise.resolve(); } });
    return requests;
  };
  assert.deepEqual(visit('DDEI-1234ABCD'), ['https://api.ddei.online/api/affiliates/click']);
  assert.deepEqual(visit('UNN-1234ABCD'), ['https://academic.mabrigkorie.org/api/referrals/click']);
});
