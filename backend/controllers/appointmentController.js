const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

const createAppointment = async (req, res) => {
  try {
    const {
      patientName,
      patientAge,
      patientGender,
      patientPhone,
      patientEmail,
      doctorId,
      appointmentDate,
      timeSlot,
      symptoms
    } = req.body;

    if (!doctorId) return res.status(400).json({ success: false, message: 'Doctor is required' });

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });

    const appointment = await Appointment.create({
      patientName,
      patientAge,
      patientGender,
      patientPhone,
      patientEmail,
      doctor: doctor._id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      fee: doctor.fee,
      appointmentDate,
      timeSlot,
      symptoms
    });

    res.status(201).json({ success: true, message: 'Appointment booked successfully', appointment });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, count: appointments.length, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createAppointment, getAppointments };
