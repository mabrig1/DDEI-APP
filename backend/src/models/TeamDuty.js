const mongoose = require('mongoose');

// The duties one person ticked for one day, week or month.
const teamDutySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    period: { type: String, enum: ['day', 'week', 'month'], required: true },
    startsOn: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    done: [{ type: String, maxlength: 20 }],
    // Not working that day, so no reminder is sent.
    off: { type: Boolean, default: false },
  },
  { timestamps: true }
);
teamDutySchema.index({ user: 1, period: 1, startsOn: 1 }, { unique: true });

module.exports = mongoose.model('TeamDuty', teamDutySchema);
