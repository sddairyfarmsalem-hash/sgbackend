const mongoose = require('mongoose');

const cattleSchema = new mongoose.Schema({
  tagId: { type: String, required: true, unique: true, trim: true }, // e.g., SGD-01
  name: { type: String, required: true, trim: true },
  breed: { type: String, enum: ['HF', 'Jersey', 'Gir', 'Crossbred'], default: 'Crossbred' },
  status: { type: String, enum: ['Milking', 'Dry', 'Pregnant', 'Heifer', 'Sold'], default: 'Milking' },
  lactationNumber: { type: Number, default: 1 },
  lastCalvingDate: { type: Date },
  expectedCalvingDate: { type: Date },
  notes: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Cattle', cattleSchema);