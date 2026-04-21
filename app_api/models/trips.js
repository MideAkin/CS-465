const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  length: String,
  start: String,
  resort: String,
  perPerson: String,
  image: String,
  description: String
});

mongoose.model('Trip', tripSchema);