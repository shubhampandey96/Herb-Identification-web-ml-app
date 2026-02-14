const mongoose = require('mongoose');

const herbSchema = new mongoose.Schema({
  scientificName: { type: String, required: true },
  localNames: [String],
  benefits: [String],
  usage: String,
  precautions: String,
  imageUrl: String,
}, { timestamps: true });

module.exports = mongoose.model('Herb', herbSchema);
