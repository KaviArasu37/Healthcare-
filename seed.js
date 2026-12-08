const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Doctor = require('./models/Doctor');

const doctors = [
  { name: 'Dr. Saravana', specialization: 'Cardiologist', experience: 10, hospital: 'City Heart Hospital', fee: 700, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.8, image: '❤️' },
  { name: 'Dr. Johnny', specialization: 'Dentist', experience: 8, hospital: 'Smile Care Dental Clinic', fee: 500, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.6, image: '🦷' },
  { name: 'Dr. Emily willy', specialization: 'Orthopedic', experience: 12, hospital: 'Bone & Joint Center', fee: 800, availableDays: ['Monday', 'Tuesday', 'Thursday'], rating: 4.9, image: '🦴' },
  { name: 'Dr. Mahenran', specialization: 'Neurologist', experience: 15, hospital: 'Brain Care Institute', fee: 1200, availableDays: ['Wednesday', 'Thursday', 'Friday'], rating: 4.7, image: '🧠' },
  { name: 'Dr. Limia', specialization: 'Pediatrician', experience: 9, hospital: 'Kids Health Clinic', fee: 600, availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], rating: 4.9, image: '👶' },
  { name: 'Dr. Robert Kim', specialization: 'Cardiologist', experience: 14, hospital: 'City Heart Hospital', fee: 900, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.5, image: '❤️' },
  { name: 'Dr. bargaw', specialization: 'Dentist', experience: 6, hospital: 'Smile Care Dental Clinic', fee: 450, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.4, image: '🦷' },
  { name: 'Dr. Dhoni', specialization: 'Orthopedic', experience: 11, hospital: 'Sports Injury Center', fee: 750, availableDays: ['Monday', 'Wednesday', 'Saturday'], rating: 4.6, image: '🦴' }
];

const seed = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.log('MongoDB is not configured, so there is nothing to seed.');
    console.log('The server already uses the built-in in-memory doctor list.');
    return;
  }

  try {
    await Doctor.deleteMany({});
    const inserted = await Doctor.insertMany(doctors);
    console.log(`Seeded ${inserted.length} doctors.`);
    mongoose.connection.close();
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
