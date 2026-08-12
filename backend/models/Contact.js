const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: [true, 'Message is required'], trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', contactSchema);
