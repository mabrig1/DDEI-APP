const mongoose = require('mongoose');
const { ENGAGEMENT_TYPES, OPPORTUNITY_STATUSES } = require('../utils/work');

// Real vacancies entered by an administrator. Publishing rules live in
// utils/work.js (opportunityError), because a draft may be incomplete.
const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    employer: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, default: '', maxlength: 5000 },
    skillId: { type: String, default: '', maxlength: 64 },
    engagementType: { type: String, enum: ['', ...ENGAGEMENT_TYPES], default: '' },
    pay: { type: String, default: '', maxlength: 160 },
    paidWorkConfirmed: { type: Boolean, default: false },
    location: { type: String, default: '', maxlength: 160 },
    applyUrl: { type: String, default: '', maxlength: 1000 },
    applyEmail: { type: String, default: '', maxlength: 320 },
    closesAt: { type: Date, default: null },
    // Internal: how the employer was checked. Never returned publicly.
    verificationNote: { type: String, default: '', maxlength: 2000 },
    status: { type: String, enum: OPPORTUNITY_STATUSES, default: 'draft' },
  },
  { timestamps: true }
);

opportunitySchema.index({ status: 1, closesAt: 1 });

module.exports = mongoose.model('Opportunity', opportunitySchema);
