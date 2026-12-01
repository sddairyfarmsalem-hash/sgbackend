const Cattle = require('../models/Cattle');
const MilkLog = require('../models/MilkLog');
const Transaction = require('../models/Transaction');
const HealthLog = require('../models/HealthLog');

const getDashboardSummary = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const [financials, unsettledMilk, monthMilkStats, upcomingAlerts, herdCounts] = await Promise.all([
      Transaction.aggregate([
        { $match: { date: { $gte: startOfMonth } } },
        {
          $facet: {
            totals: [{ $group: { _id: '$type', total: { $sum: '$amount' } } }],
            expenseByCategory: [
              { $match: { type: 'Expense' } },
              { $group: { _id: '$category', total: { $sum: '$amount' } } },
              { $sort: { total: -1 } }
            ]
          }
        }
      ]),
      MilkLog.aggregate([
        { $match: { isSettled: false, buyerType: 'Society/Dairy' } },
        { $group: { _id: null, amount: { $sum: '$totalAmount' }, litres: { $sum: '$totalLitres' } } }
      ]),
      MilkLog.aggregate([
        { $match: { date: { $gte: startOfMonth } } },
        { $group: { _id: null, totalLitres: { $sum: '$totalLitres' }, avgFat: { $avg: '$fatPercent' } } }
      ]),
      HealthLog.find({ nextDueDate: { $gte: now, $lte: nextWeek } }).populate('cattleId', 'tagId name'),
      Cattle.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }])
    ]);

    const totalsMap = Object.fromEntries((financials[0]?.totals || []).map(t => [t._id, t.total]));
    const income = totalsMap.Income || 0;
    const expense = totalsMap.Expense || 0;

    res.json({
      monthIncome: income,
      monthExpense: expense,
      netProfit: income - expense,
      expenseBreakdown: financials[0]?.expenseByCategory || [],
      unsettledMilk: unsettledMilk[0] || { amount: 0, litres: 0 },
      monthMilk: {
        totalLitres: monthMilkStats[0]?.totalLitres || 0,
        avgFat: Number((monthMilkStats[0]?.avgFat || 0).toFixed(2))
      },
      upcomingAlerts,
      herdCounts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardSummary };