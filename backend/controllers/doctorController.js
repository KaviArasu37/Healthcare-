const Doctor = require('../models/Doctor');
const { isMongoConnected } = require('../config/db');
const store = require('../store');

const getDoctors = async (req, res) => {
  try {
    const { search, specialization } = req.query;
    if (isMongoConnected()) {
      const filter = {};
      if (specialization) filter.specialization = specialization;
      if (search) filter.name = { $regex: search, $options: 'i' };
      const doctors = await Doctor.find(filter).sort({ rating: -1 });
      return res.json({ success: true, count: doctors.length, doctors });
    }
    let list = [...store.doctors];
    if (specialization) list = list.filter(d => d.specialization === specialization);
    if (search) list = list.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
    res.json({ success: true, count: list.length, doctors: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getDoctor = async (req, res) => {
  try {
    if (isMongoConnected()) {
      const doctor = await Doctor.findById(req.params.id);
      if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
      return res.json({ success: true, doctor });
    }
    const doctor = store.doctors.find(d => d._id === req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getDoctors, getDoctor };
