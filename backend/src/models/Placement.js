const mongoose = require('mongoose');
const { ENGAGEMENT_TYPES } = require('../utils/work');

// A person confirmed to have started paid work or a traineeship, with the
// evidence for it. This is the only source for employment figures reported to
// partners. Affiliates are never recorded here.
const placementSchema = new mongoose.Schema(
  {
    participantName: { type: String, required: true, trim: true, maxlength: 120 },
    participantEmail: { type: String, required: true, lowercase: true, trim: true, maxlength: 320 },
    employer: { type: String, required: true, trim: true, maxlength: 180 },
    jobTitle: { type: String, required: true, trim: true, maxlength: 160 },
    engagementType: { type: String, enum: ENGAGEMENT_TYPES, required: true },
    startedAt: { type: Date, required: true },
    evidence: { type: String, required: true, maxlength: 2000 },
    consentAt: { type: Date, required: true },
  },
  { timestamps: true }
);

placementSchema.index({ engagementType: 1, participantEmail: 1 });

module.exports = mongoose.model('Placement', placementSchema);
