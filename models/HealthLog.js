const mongoose = require('mongoose');

const healthLogSchema = new mongoose.Schema({
  cattleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cattle', required: true },
  date: { type: Date, required: true },
  eventType: { type: String, enum: ['Vaccination', 'Deworming', 'Treatment', 'AI / Breeding', 'PD Check'], required: true },
  description: { type: String, trim: true },
  nextDueDate: { type: Date },
  cost: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('HealthLog', healthLogSchema);