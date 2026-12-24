const mongoose = require('mongoose');

// One row per confirmed sale. The unique payment reference is what stops a
// repeated Paystack webhook from crediting the same sale twice.
const affiliateCommissionSchema = new mongoose.Schema(
  {
    affiliate: { type: mongoose.Schema.Types.ObjectId, ref: 'Affiliate', required: true },
    referralCode: { type: String, required: true },
    paymentReference: { type: String, required: true, unique: true },
    product: { type: String, required: true },
    saleAmountNGN: { type: Number, required: true, min: 0 },
    ratePercent: { type: Number, required: true, min: 0, max: 100 },
    commissionNGN: { type: Number, required: true, min: 0 },
    soldAt: { type: Date, required: true },
    // owed → paid, or owed → void (for example after a refund).
    status: { type: String, enum: ['owed', 'paid', 'void'], default: 'owed' },
    payoutReference: { type: String, default: null, maxlength: 160 },
    paidOutAt: { type: Date, default: null },
    voidReason: { type: String, default: null, maxlength: 500 },
  },
  { timestamps: true }
);

affiliateCommissionSchema.index({ affiliate: 1, soldAt: -1 });

module.exports = mongoose.model('AffiliateCommission', affiliateCommissionSchema);
