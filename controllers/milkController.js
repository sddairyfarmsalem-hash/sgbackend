const MilkLog = require('../models/MilkLog');
const Transaction = require('../models/Transaction');

const getMilkLogs = async (req, res) => {
  try {
    const logs = await MilkLog.find()
      .populate('cowYields.cattleId', 'tagId name')
      .sort({ date: -1, createdAt: -1 })
      .limit(60);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addMilkLog = async (req, res) => {
  try {
    const { date, shift, cowYields, totalLitres, fatPercent, snfPercent, ratePerLitre, buyerType } = req.body;
    const totalAmount = Number((totalLitres * ratePerLitre).toFixed(2));

    const log = await MilkLog.create({
      date,
      shift,
      cowYields,
      totalLitres,
      fatPercent,
      snfPercent,
      ratePerLitre,
      totalAmount,
      buyerType
    });

    res.status(201).json(log);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const settleMilkPayout = async (req, res) => {
  try {
    const { startDate, endDate, paymentMode = 'Bank Transfer', actualReceivedAmount } = req.body;

    const filter = {
      isSettled: false,
      buyerType: 'Society/Dairy',
      date: { $gte: new Date(startDate), $lte: new Date(endDate) }
    };

    const unsettledLogs = await MilkLog.find(filter);
    if (!unsettledLogs.length) {
      return res.status(400).json({ message: 'No unsettled milk logs found in this date range' });
    }

    const calculatedTotal = unsettledLogs.reduce((sum, item) => sum + item.totalAmount, 0);
    const finalAmount = actualReceivedAmount ? Number(actualReceivedAmount) : Number(calculatedTotal.toFixed(2));

    await MilkLog.updateMany(filter, { $set: { isSettled: true, settledAt: new Date() } });

    const payoutTx = await Transaction.create({
      date: new Date(),
      type: 'Income',
      category: 'Milk Payout',
      amount: finalAmount,
      paymentMode,
      notes: `Dairy settlement (${startDate} to ${endDate}) - ${unsettledLogs.length} shifts`
    });

    res.json({ settledCount: unsettledLogs.length, payoutTx });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMilkLog = async (req, res) => {
  try {
    const log = await MilkLog.findByIdAndDelete(req.params.id);
    if (!log) return res.status(404).json({ message: 'Milk log not found' });
    res.json({ message: 'Milk log deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMilkLogs, addMilkLog, settleMilkPayout, deleteMilkLog };