const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  votes: { type: Number, default: 0 }
}, { _id: false });

const pollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [optionSchema],
  voters: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Poll', pollSchema);
