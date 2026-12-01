const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  date: { type: Date, required: true, index: true },
  type: { type: String, enum: ['Income', 'Expense'], required: true },
  category: {
    type: String,
    enum: [
      'Milk Payout', 'Cattle Sale', 'Manure Sale', 'Subsidy',
      'Bypass Pellets & Concentrate', 'Dry & Green Fodder', 'Mineral Mixture',
      'Veterinary & Medicine', 'Labour', 'Utilities & Fuel', 'Shed & Equipment'
    ],
    required: true
  },
  amount: { type: Number, required: true },
  quantity: { type: Number },
  unit: { type: String, trim: true },
  cattleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cattle', default: null },
  paymentMode: { type: String, enum: ['Cash', 'UPI', 'Bank Transfer'], default: 'Cash' },
  notes: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);