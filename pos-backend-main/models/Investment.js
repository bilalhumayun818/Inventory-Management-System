// models/Investment.js

const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  withdrawAmount: { type: Number, default: 0 }
});

const subInvestmentSchema = new mongoose.Schema({
  subInvestment: { type: String, required: true },
  shareCount: { type: Number, required: true },
  oneShareValue: { type: Number, required: true },
  investedMoney: { type: Number, required: true },
  currentInvestment: { type: Number, required: true },
  initialShareCount: { type: Number, default: 0 },
  soldShareCount: { type: Number, default: 0 },
  soldAmount: { type: Number, default: 0 },
  profitOrLoss: { type: Number, default: 0 }
}, { _id: false });

const withdrawLogSchema = new mongoose.Schema({
  amount: Number,
  selectedPerson: String,
  withdrawReason: String,
  date: { type: Date, default: Date.now }
}, { _id: false });

const investmentSchema = new mongoose.Schema({
  investmentName: { type: String, required: true },
  persons: [personSchema],
  subInvestments: [subInvestmentSchema],
  withdrawLogs: [withdrawLogSchema] // ✅ new log field
}, { timestamps: true });

module.exports = mongoose.model('Investment', investmentSchema);
