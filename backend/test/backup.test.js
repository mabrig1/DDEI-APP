const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { gunzipSync, gzipSync } = require('node:zlib');
const { Writable } = require('node:stream');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
const app = require('../src/app');
const { SKIPPED_MODELS, backupModels, readBackup, restoreBackup, writeBackup } = require('../src/utils/backup');
const { User, Subscription, Affiliate, AdminCredential } = mongoose.models;

const ADMIN_PASSWORD = 'Backup administrator passphrase';
let db, server, url;

before(async () => {
  db = await MongoMemoryServer.create();
  process.env.MONGODB_URI = db.getUri();
  await mongoose.connect(db.getUri());
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  server = app.listen(0);
  url = `http://127.0.0.1:${server.address().port}/api/admin/backup`;
});
after(async () => { server.close(); await mongoose.disconnect(); await db.stop(); });

let learner;
beforeEach(async () => {
  await Promise.all(Object.values(mongoose.models).map((model) => model.deleteMany({})));
  await AdminCredential.create({ key: 'primary', username: 'owner', passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 4), sessionVersion: 'v1' });
  learner = await User.create({
    name: 'Ngọzi ₦ Test', email: 'ngozi@example.com', password: 'learner-pass-1', resetPasswordToken: 'reset-secret',
    courseProgress: [{ courseId: 'c1', completedLessons: ['a', 'b'], updatedAt: new Date('2026-12-01') }],
  });
  await Subscription.create({ user: learner._id, plan: 'p', reference: 'ref-1', amount: 10000, status: 'success' });
});

const adminToken = (version = 'v1') => jwt.sign({ sub: 'admin', isAdmin: true, sv: version }, process.env.JWT_SECRET);
const download = (password, token = adminToken()) => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
  body: JSON.stringify({ password }),
});
const downloaded = async () => Buffer.from(await (await download(ADMIN_PASSWORD)).arrayBuffer());

test('every kind of record is in the backup, or left out on purpose', () => {
  const dir = path.join(__dirname, '../src/models');
  const defined = fs.readdirSync(dir).map((file) => fs.readFileSync(path.join(dir, file), 'utf8').match(/mongoose\.model\('(\w+)'/)[1]);
  assert.deepEqual([...backupModels(), ...SKIPPED_MODELS].sort(), defined.sort());
});

test('a backup needs an admin session and the admin password', async () => {
  assert.equal((await download(ADMIN_PASSWORD, null)).status, 401);
  assert.equal((await download(ADMIN_PASSWORD, adminToken('old'))).status, 401);
  assert.equal((await download(ADMIN_PASSWORD, jwt.sign({ sub: String(learner._id) }, process.env.JWT_SECRET))).status, 403);
  for (const wrong of ['learner-pass-1', '', undefined, { $ne: '' }]) assert.equal((await download(wrong)).status, 403);
});

test('repeated wrong passwords are blocked', async () => {
  for (let i = 0; i < 8; i += 1) await download('wrong');
  assert.equal((await download(ADMIN_PASSWORD)).status, 429);
});

test('the file holds the records but no sign-in secrets', async () => {
  const text = gunzipSync(await downloaded()).toString('utf8');
  assert.match(text, /Ngọzi ₦ Test/);
  assert.match(text, /ref-1/);
  for (const secret of ['reset-secret', learner.password, '$2a$', '$2b$', 'passwordHash']) assert.equal(text.includes(secret), false, secret);
});

test('lost records come back exactly, and records that exist are not touched', async () => {
  const file = readBackup(await downloaded());
  const original = await User.collection.findOne({ _id: learner._id });
  await User.deleteMany({});
  await Subscription.updateOne({ reference: 'ref-1' }, { amount: 1 });

  assert.deepEqual((await restoreBackup(file)).User, { inBackup: 1, missing: 1, restored: 0, conflicts: 0 });
  assert.equal(await User.countDocuments(), 0);

  const report = await restoreBackup(file, { confirm: true });
  assert.equal(report.User.restored, 1);
  assert.equal(report.Subscription.restored, 0);
  assert.equal((await Subscription.findOne({ reference: 'ref-1' })).amount, 1);

  const { password: oldPassword, resetPasswordToken, resetPasswordExpires, ...kept } = original;
  const { password, ...restored } = await User.collection.findOne({ _id: learner._id });
  assert.deepEqual(restored, kept);
  assert.notEqual(password, oldPassword);
  assert.equal(await (await User.findById(learner._id)).comparePassword('learner-pass-1'), false);
});

test('a learner who signed up again with the same email is kept as they are', async () => {
  const file = readBackup(await downloaded());
  await User.deleteMany({});
  await User.create({ name: 'New account', email: 'ngozi@example.com', password: 'another-pass-1' });
  assert.deepEqual((await restoreBackup(file, { confirm: true })).User, { inBackup: 1, missing: 1, restored: 0, conflicts: 1 });
  assert.equal((await User.findOne({ email: 'ngozi@example.com' })).name, 'New account');
});

test('a cut-off, damaged or wrong file is refused', async () => {
  const lines = gunzipSync(await downloaded()).toString('utf8').trimEnd().split('\n');
  const pack = (list) => gzipSync(list.join('\n'));
  assert.throws(() => readBackup(pack(lines.slice(0, -1))), /incomplete/);
  assert.throws(() => readBackup(pack([lines[0], lines.at(-1)])), /damaged/);
  assert.throws(() => readBackup(pack(['{}', lines.at(-1)])), /not a DDEI backup/);
});

test('a large backup is complete, and a cancelled one stops', async () => {
  await Affiliate.collection.insertMany(Array.from({ length: 20000 }, (_, i) => ({ user: new mongoose.Types.ObjectId(), note: crypto.randomBytes(200).toString('hex'), referralCode: `C${i}` })));
  assert.equal(readBackup(await downloaded()).records.Affiliate.length, 20000);

  const cancelled = new Writable({ write(chunk, encoding, done) { this.destroy(); done(); } });
  await assert.rejects(writeBackup(cancelled));
});
