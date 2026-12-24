const AffiliateCommission = require('../models/AffiliateCommission');
const SalaryPayment = require('../models/SalaryPayment');

// Field marketers earn a salary, on top of their usual commission, for each
// calendar month in which they close enough HostRx sales.
const FIELD_TERMS = {
  salaryNGN: 50000,
  salesForSalary: 4,
  minimumSales: 3,
  // The price of a basic online shop. Smaller sales earn commission only.
  minimumSaleNGN: 150000,
};

/** The calendar month of `date` in Nigerian time, as YYYY-MM. */
const monthOf = (date) => new Date(date.getTime() + 60 * 60 * 1000).toISOString().slice(0, 7);

/**
 * Work out each field marketer's sales this month and the months that earned a
 * salary. A month counts once it is over; refunded sales never count.
 * Returns a Map from affiliate id to { startedAt, active, salesThisMonth, salaries }.
 */
async function fieldRecords(affiliates, now = new Date()) {
  const team = affiliates.filter((affiliate) => affiliate.fieldStartedAt);
  if (!team.length) return new Map();
  const ids = { $in: team.map((affiliate) => affiliate._id) };
  const [sales, payments] = await Promise.all([
    AffiliateCommission.find({
      affiliate: ids, source: 'HOSTRX', status: { $ne: 'void' }, saleAmountNGN: { $gte: FIELD_TERMS.minimumSaleNGN },
    }).select('affiliate soldAt').lean(),
    SalaryPayment.find({ affiliate: ids }).sort({ month: -1 }).lean(),
  ]);

  const thisMonth = monthOf(now);
  return new Map(team.map((affiliate) => {
    const id = String(affiliate._id);
    const months = {};
    for (const { affiliate: seller, soldAt } of sales) {
      if (String(seller) !== id || soldAt < affiliate.fieldStartedAt) continue;
      if (affiliate.fieldEndedAt && soldAt >= affiliate.fieldEndedAt) continue;
      months[monthOf(soldAt)] = (months[monthOf(soldAt)] || 0) + 1;
    }
    const paid = payments.filter((payment) => String(payment.affiliate) === id);
    const due = Object.keys(months)
      .filter((month) => month < thisMonth && months[month] >= FIELD_TERMS.salesForSalary && !paid.some((payment) => payment.month === month))
      .map((month) => ({ month, sales: months[month], amountNGN: FIELD_TERMS.salaryNGN, status: 'due' }));
    return [id, {
      startedAt: affiliate.fieldStartedAt,
      active: affiliate.status === 'approved' && !affiliate.fieldEndedAt,
      salesThisMonth: months[thisMonth] || 0,
      salaries: [
        ...due,
        ...paid.map(({ month, sales: count, amountNGN, payoutReference }) => ({ month, sales: count, amountNGN, payoutReference, status: 'paid' })),
      ].sort((a, b) => b.month.localeCompare(a.month)),
    }];
  }));
}

module.exports = { FIELD_TERMS, fieldRecords, monthOf };
