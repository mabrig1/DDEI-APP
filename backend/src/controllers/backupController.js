const { isAdminPassword } = require('./adminCredentialController');
const { writeBackup } = require('../utils/backup');

// Holds everyone's contact and bank details, so an open admin session is not
// enough. A wrong password answers 403: 401 would sign the administrator out.
async function downloadBackup(req, res) {
  if (!(await isAdminPassword(req.body.password))) {
    return res.status(403).json({ message: 'That is not your admin password. Please try again.' });
  }
  res.setHeader('Content-Type', 'application/gzip');
  res.setHeader('Content-Disposition', `attachment; filename="ddei-backup-${new Date().toISOString().slice(0, 10)}.ndjson.gz"`);
  try {
    await writeBackup(res);
  } catch (err) {
    console.error('Backup download failed:', err.message);
  }
  return undefined;
}

module.exports = { downloadBackup };
