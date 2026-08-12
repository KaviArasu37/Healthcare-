const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: [true, 'Patient name is required'], trim: true },
    patientAge: { type: Number, required: [true, 'Patient age is required'], min: 1, max: 120 },
    patientGender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    patientPhone: {
      type: String,
      required: true,
      match: [/^\d{10}$/, 'Phone number must be exactly 10 digits']
    },
    patientEmail: { type: String, required: true, trim: true, lowercase: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    doctorName: { type: String },
    specialization: { type: String },
    fee: { type: Number },
    appointmentDate: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    symptoms: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Booked', 'Completed', 'Cancelled'], default: 'Booked' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
