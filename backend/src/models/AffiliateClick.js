const mongoose = require('mongoose');

// One row per browser session, per affiliate, per day. The session ID is
// random and hashed; no IP address or personal detail is stored.
const affiliateClickSchema = new mongoose.Schema({
  affiliate: { type: mongoose.Schema.Types.ObjectId, ref: 'Affiliate', required: true },
  sessionHash: { type: String, required: true },
  day: { type: String, required: true },
  source: { type: String, enum: ['DDEI', 'HOSTRX'], default: 'DDEI' },
});

affiliateClickSchema.index({ affiliate: 1, day: 1, sessionHash: 1 }, { unique: true });

module.exports = mongoose.model('AffiliateClick', affiliateClickSchema);
