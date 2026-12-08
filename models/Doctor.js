const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Doctor name is required'] },
    specialization: { type: String, required: [true, 'Specialization is required'] },
    experience: { type: Number, default: 0 },
    hospital: { type: String, required: [true, 'Hospital is required'] },
    fee: { type: Number, required: [true, 'Consultation fee is required'] },
    availableDays: { type: [String], default: [] },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    image: { type: String, default: '👨‍⚕️' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
