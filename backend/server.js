const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) =>
  res.json({ success: true, message: 'HealthCare+ API is running', time: new Date() })
);

app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

// Serve the frontend (works both locally and on Render).
const frontendDir = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendDir));
app.get('/', (req, res) => res.sendFile(path.join(frontendDir, 'index.html')));

app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

const PORT = process.env.PORT || 5000;

connectDB().finally(() => {
  const server = app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error('');
      console.error(`Port ${PORT} is already in use.`);
      console.error('Another copy of this server is probably already running.');
      console.error(`Just open http://localhost:${PORT} in your browser, or stop the`);
      console.error(`other process and start the server again. On Windows you can run:`);
      console.error(`  Stop-Process -Id (Get-NetTCPConnection -LocalPort ${PORT} -State Listen).OwningProcess -Force`);
      console.error('');
      process.exit(1);
    }
    throw err;
  });
});
