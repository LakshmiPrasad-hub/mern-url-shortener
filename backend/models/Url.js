const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const urlSchema = new Schema({
  original_url: { type: String, required: true },
  short_code: { type: String, required: true, unique: true },
  visits: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Url', urlSchema);
