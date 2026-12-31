const crypto = require('crypto');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');
const { createGzip, gunzipSync } = require('zlib');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const { EJSON } = mongoose.mongo.BSON;

// A backup is a gzipped text file with one record per line: a header, the
// records, and an end line with the counts that proves the file is complete.
// Sign-in secrets stay out of it, so a lost file cannot open anyone's account.
const SKIPPED_MODELS = ['AdminCredential', 'AdminAuthAttempt', 'ManagementSwarmState'];
const SECRET_FIELDS = { User: ['password', 'resetPasswordToken', 'resetPasswordExpires'] };

const backupModels = () => mongoose.modelNames().filter((name) => !SKIPPED_MODELS.includes(name)).sort();

async function* backupLines(counts) {
  yield `${JSON.stringify({ ddeiBackup: 1, createdAt: new Date().toISOString() })}\n`;
  for (const name of backupModels()) {
    const hidden = Object.fromEntries((SECRET_FIELDS[name] || []).map((field) => [field, 0]));
    counts[name] = 0;
    for await (const doc of mongoose.model(name).collection.find({}, { projection: hidden })) {
      yield `{"model":${JSON.stringify(name)},"doc":${EJSON.stringify(doc)}}\n`;
      counts[name] += 1;
    }
  }
  yield `${JSON.stringify({ end: true, counts })}\n`;
}

// Sends records as they are read, so the size of the database does not matter.
// If anything fails, the connection breaks and the browser cannot save half a file.
async function writeBackup(output) {
  const counts = {};
  await pipeline(Readable.from(backupLines(counts)), createGzip(), output);
  return counts;
}

function readBackup(file) {
  const lines = gunzipSync(file).toString('utf8').trimEnd().split('\n');
  const header = JSON.parse(lines.shift());
  const end = lines.length ? JSON.parse(lines.pop()) : {};
  if (header.ddeiBackup !== 1) throw new Error('This is not a DDEI backup file');
  if (!end.end) throw new Error('This backup file is incomplete');

  const records = Object.fromEntries(Object.keys(end.counts).map((name) => [name, []]));
  for (const text of lines) {
    const { model, doc } = EJSON.parse(text);
    records[model].push(doc);
  }
  for (const [name, count] of Object.entries(end.counts)) {
    if (records[name].length !== count) throw new Error(`This backup file is damaged: ${name} records are missing`);
  }
  return { createdAt: header.createdAt, records };
}

// Adds back records that are missing. A record that still exists is never changed.
async function restoreBackup({ records }, { confirm = false } = {}) {
  const report = {};
  for (const [name, docs] of Object.entries(records)) {
    if (!backupModels().includes(name)) throw new Error(`Unknown kind of record: ${name}`);
    const { collection } = mongoose.model(name);
    const existing = new Set((await collection.find({}, { projection: { _id: 1 } }).toArray()).map(({ _id }) => String(_id)));
    const missing = docs.filter(({ _id }) => !existing.has(String(_id)));
    report[name] = { inBackup: docs.length, missing: missing.length, restored: 0, conflicts: 0 };
    if (!confirm || !missing.length) continue;
    if (name === 'User') {
      // Nobody knows this password. Learners choose a new one with "Forgot password".
      const password = await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 10);
      missing.forEach((doc) => { doc.password = password; });
    }
    try {
      report[name].restored = (await collection.insertMany(missing, { ordered: false })).insertedCount;
    } catch (err) {
      // For example, a learner who signed up again with the same email.
      const errors = [].concat(err.writeErrors || []);
      if (!errors.length || errors.some(({ code }) => code !== 11000)) throw err;
      report[name].conflicts = errors.length;
      report[name].restored = missing.length - errors.length;
    }
  }
  return report;
}

module.exports = { SKIPPED_MODELS, backupModels, writeBackup, readBackup, restoreBackup };
