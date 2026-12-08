let doctors = [
  { _id: '1', name: 'Dr. Saravana', specialization: 'Cardiologist', experience: 10, hospital: 'City Heart Hospital', fee: 700, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.8, image: '❤️' },
  { _id: '2', name: 'Dr. Johnny', specialization: 'Dentist', experience: 8, hospital: 'Smile Care Dental Clinic', fee: 500, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.6, image: '🦷' },
  { _id: '3', name: 'Dr. Emily willy', specialization: 'Orthopedic', experience: 12, hospital: 'Bone & Joint Center', fee: 800, availableDays: ['Monday', 'Tuesday', 'Thursday'], rating: 4.9, image: '🦴' },
  { _id: '4', name: 'Dr. Mahenran', specialization: 'Neurologist', experience: 15, hospital: 'Brain Care Institute', fee: 1200, availableDays: ['Wednesday', 'Thursday', 'Friday'], rating: 4.7, image: '🧠' },
  { _id: '5', name: 'Dr. Limia', specialization: 'Pediatrician', experience: 9, hospital: 'Kids Health Clinic', fee: 600, availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], rating: 4.9, image: '👶' },
  { _id: '6', name: 'Dr. Robert Kim', specialization: 'Cardiologist', experience: 14, hospital: 'City Heart Hospital', fee: 900, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.5, image: '❤️' },
  { _id: '7', name: 'Dr. bargaw', specialization: 'Dentist', experience: 6, hospital: 'Smile Care Dental Clinic', fee: 450, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.4, image: '🦷' },
  { _id: '8', name: 'Dr. Dhoni', specialization: 'Orthopedic', experience: 11, hospital: 'Sports Injury Center', fee: 750, availableDays: ['Monday', 'Wednesday', 'Saturday'], rating: 4.6, image: '🦴' }
];

let appointments = [];
let nextAppointmentId = 1;
let contacts = [];
let nextContactId = 1;

module.exports = {
  doctors,
  appointments,
  contacts,
  getNextAppointmentId: () => nextAppointmentId++,
  getNextContactId: () => nextContactId++
};
