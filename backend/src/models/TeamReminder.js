const mongoose = require('mongoose');

// A reminder AgentOS sent. One a person, day and time, so a repeated run sends nothing twice.
const teamReminderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    day: { type: String, required: true },
    moment: { type: String, enum: ['morning', 'evening'], required: true },
    title: { type: String, required: true, maxlength: 200 },
    finished: [{ type: String, maxlength: 300 }],
    unfinished: [{ type: String, maxlength: 300 }],
    emailed: { type: Boolean, default: false },
  },
  { timestamps: true }
);
teamReminderSchema.index({ user: 1, day: 1, moment: 1 }, { unique: true });
teamReminderSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

module.exports = mongoose.model('TeamReminder', teamReminderSchema);
