const mongoose = require('mongoose');

const LEAD_PRODUCTS = ['hostrx-shop', 'hostrx-page', 'supplyhq', 'ddei-course', 'ddei-class', 'partnership', 'other'];
const LEAD_STAGES = ['pitched', 'interested', 'won', 'lost'];

// Someone a team member has pitched to. Every pitch and follow-up is kept in
// `history`, so the daily, weekly and monthly totals are counted, not typed in.
const teamLeadSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    contact: { type: String, default: '', trim: true, maxlength: 160 },
    place: { type: String, default: '', trim: true, maxlength: 160 },
    product: { type: String, enum: LEAD_PRODUCTS, required: true },
    pitch: { type: String, required: true, trim: true, maxlength: 2000 },
    stage: { type: String, enum: LEAD_STAGES, default: 'pitched' },
    followUpOn: { type: String, default: null, match: /^\d{4}-\d{2}-\d{2}$/ },
    history: [{
      _id: false,
      on: { type: String, required: true },
      kind: { type: String, enum: ['pitch', 'followup', 'won', 'lost'], required: true },
      note: { type: String, default: '', trim: true, maxlength: 1000 },
    }],
  },
  { timestamps: true }
);
teamLeadSchema.index({ user: 1, stage: 1, followUpOn: 1 });
teamLeadSchema.index({ user: 1, 'history.on': 1 });

module.exports = mongoose.model('TeamLead', teamLeadSchema);
module.exports.LEAD_PRODUCTS = LEAD_PRODUCTS;
module.exports.LEAD_STAGES = LEAD_STAGES;
