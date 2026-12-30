const mongoose = require('mongoose');

// One person's report for one day, week or month. Saving again updates it.
const text = { type: String, default: '', trim: true, maxlength: 4000 };
const teamReportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    period: { type: String, enum: ['day', 'week', 'month'], required: true },
    // The day, the Monday of the week, or the first of the month, in Nigerian time.
    startsOn: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    done: { ...text, required: true },
    problems: text,
    next: text,
    // Days only. Weeks and months add these up.
    hours: { type: Number, default: 0, min: 0, max: 24 },
    count: { type: Number, default: 0, min: 0, max: 500 },
    managerNote: { type: String, default: '', trim: true, maxlength: 2000 },
    reviewedAt: { type: Date, default: null },
  },
  { timestamps: true }
);
teamReportSchema.index({ user: 1, period: 1, startsOn: -1 }, { unique: true });
teamReportSchema.index({ startsOn: -1 });

module.exports = mongoose.model('TeamReport', teamReportSchema);
