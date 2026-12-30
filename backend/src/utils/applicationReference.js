const crypto = require('crypto');

// No 0, O, 1, I or L: people read these aloud and copy them from a screenshot.
const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

/** For example JOB-7KQ2MXRA. */
function newReference(prefix) {
  return `${prefix}-${Array.from({ length: 8 }, () => LETTERS[crypto.randomInt(LETTERS.length)]).join('')}`;
}

/** The schema field. Only new records get a default, so an old one never shows a code that is not saved. */
const referenceField = (prefix) => ({
  type: String, unique: true, sparse: true, maxlength: 20,
  default() { return this.isNew ? newReference(prefix) : undefined; },
});

module.exports = { newReference, referenceField };
