#!/usr/bin/env node
/**
 * Puts back records from a file made with "Download backup" in the admin.
 *
 *   npm run backup:restore -- path/to/ddei-backup.ndjson.gz             # report only
 *   npm run backup:restore -- path/to/ddei-backup.ndjson.gz --confirm   # write
 *
 * Only missing records are added. Records that still exist are left alone.
 * Passwords are not in the file: restored learners use "Forgot password".
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { readBackup, restoreBackup } = require('../utils/backup');

const modelsDir = path.join(__dirname, '../models');
fs.readdirSync(modelsDir).forEach((file) => require(path.join(modelsDir, file)));

async function main() {
  const args = process.argv.slice(2);
  const file = args.find((arg) => !arg.startsWith('--'));
  const confirm = args.includes('--confirm');
  if (!file) throw new Error('Give the path of the backup file');
  const backup = readBackup(fs.readFileSync(file));
  await connectDB();
  console.log(`Backup made ${backup.createdAt}`);
  console.table(await restoreBackup(backup, { confirm }));
  console.log(confirm ? 'Done.' : 'Nothing was written. Add --confirm to restore the missing records.');
}

main()
  .catch((err) => { console.error(err.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
