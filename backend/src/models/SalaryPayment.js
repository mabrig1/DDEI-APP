const mongoose = require('mongoose');

// One month's salary paid to a field marketer, by a bank transfer made outside
// the app. The unique index stops the same month being recorded twice.
const salaryPaymentSchema = new mongoose.Schema(
  {
    affiliate: { type: mongoose.Schema.Types.ObjectId, ref: 'Affiliate', required: true },
    month: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
    sales: { type: Number, required: true },
    amountNGN: { type: Number, required: true },
    payoutReference: { type: String, required: true, maxlength: 160 },
  },
  { timestamps: true }
);

salaryPaymentSchema.index({ affiliate: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('SalaryPayment', salaryPaymentSchema);
