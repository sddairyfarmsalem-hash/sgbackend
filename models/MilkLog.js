const mongoose = require('mongoose');

const milkLogSchema = new mongoose.Schema({
  date: { type: Date, required: true, index: true },
  shift: { type: String, enum: ['Morning', 'Evening'], required: true },
  cowYields: [{
    cattleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cattle' },
    litres: { type: Number }
  }],
  totalLitres: { type: Number, required: true },
  fatPercent: { type: Number, required: true },
  snfPercent: { type: Number },
  ratePerLitre: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  buyerType: { type: String, enum: ['Society/Dairy', 'Direct Customer', 'Home Use'], default: 'Society/Dairy' },
  isSettled: { type: Boolean, default: false },
  settledAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('MilkLog', milkLogSchema);