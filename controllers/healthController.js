const HealthLog = require('../models/HealthLog');
const Transaction = require('../models/Transaction');

const getHealthLogs = async (req, res) => {
  try {
    const query = req.query.cattleId ? { cattleId: req.query.cattleId } : {};
    const logs = await HealthLog.find(query)
      .populate('cattleId', 'tagId name')
      .sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addHealthLog = async (req, res) => {
  try {
    const record = await HealthLog.create(req.body);

    if (record.cost && record.cost > 0) {
      await Transaction.create({
        date: record.date,
        type: 'Expense',
        category: 'Veterinary & Medicine',
        amount: record.cost,
        cattleId: record.cattleId,
        notes: `${record.eventType}: ${record.description || ''}`
      });
    }

    res.status(201).json(record);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getHealthLogs, addHealthLog };