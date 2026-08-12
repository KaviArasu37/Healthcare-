const Doctor = require('../models/Doctor');

const getDoctors = async (req, res) => {
  try {
    const { search, specialization } = req.query;
    const filter = {};
    if (specialization) filter.specialization = specialization;
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }
    const doctors = await Doctor.find(filter).sort({ rating: -1 });
    res.json({ success: true, count: doctors.length, doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getDoctors, getDoctor };
