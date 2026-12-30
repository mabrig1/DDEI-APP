const mongoose = require('mongoose');
const { referenceField } = require('../utils/applicationReference');

const AFFILIATE_BACKGROUNDS = ['graduate', 'nysc', 'postgraduate', 'undergraduate', 'other'];
const AFFILIATE_STATUSES = ['pending', 'approved', 'rejected', 'suspended'];

// One affiliate per DDEI account. Commission-based and self-directed: an
// affiliate is not an employee and is never counted as a job.
const affiliateSchema = new mongoose.Schema(
  {
    reference: referenceField('AFF'),
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 320 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    background: { type: String, enum: AFFILIATE_BACKGROUNDS, required: true },
    institution: { type: String, default: '', trim: true, maxlength: 180 },
    promotionPlan: { type: String, required: true, trim: true, maxlength: 2000 },
    termsVersion: { type: String, required: true },
    termsAcceptedAt: { type: Date, required: true },
    status: { type: String, enum: AFFILIATE_STATUSES, default: 'pending' },
    // Issued on approval. Left unset before that so the sparse unique index
    // does not treat several pending applicants as duplicates.
    referralCode: { type: String, unique: true, sparse: true },
    approvedAt: { type: Date, default: null },
    // Asked to be considered as a field marketer. An administrator decides.
    wantsFieldRole: { type: Boolean, default: false },
    // Set while the person is a field marketer. See utils/fieldMarketers.js.
    fieldStartedAt: { type: Date, default: null },
    fieldEndedAt: { type: Date, default: null },
    // Where to send commission. Entered by the affiliate, never by email or chat.
    payout: {
      bankName: { type: String, default: '', trim: true, maxlength: 80 },
      accountName: { type: String, default: '', trim: true, maxlength: 120 },
      accountNumber: { type: String, default: '', maxlength: 10 },
      updatedAt: { type: Date, default: null },
    },
    adminNotes: { type: String, default: '', maxlength: 5000 },
  },
  { timestamps: true }
);

affiliateSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Affiliate', affiliateSchema);
module.exports.AFFILIATE_BACKGROUNDS = AFFILIATE_BACKGROUNDS;
module.exports.AFFILIATE_STATUSES = AFFILIATE_STATUSES;
