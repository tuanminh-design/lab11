const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  age: { type: Number, required: true, min: 0, max: 150, validate: Number.isInteger }
});

module.exports = mongoose.model('user', userSchema);
