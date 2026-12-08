<<<<<<< HEAD
# HealthCare+ (HealthcareProject-Kavi)

A doctor appointment booking site with a plain HTML/CSS/JS frontend and an Express backend.

## Project structure

```
.
├── index.html            # Frontend page
├── style.css             # Frontend styles
├── script.js             # Frontend logic (talks to the API)
└── backend/
    ├── server.js         # Express server (also serves the frontend)
    ├── config/db.js      # MongoDB connection (falls back to in-memory store)
    ├── routes/           # API routes
    ├── controllers/      # API handlers
    ├── models/           # Mongoose models
    ├── store.js          # In-memory data used when MongoDB is not configured
    └── seed.js           # Optional MongoDB seed script
```

## How to run (important)

The form needs the backend to be running. If the backend is not running, the page shows
`Failed to fetch` (the browser cannot reach `http://localhost:5000`).

1. Open a terminal in the project root (`HealthcareProject-Kavi`).
2. Install the backend dependencies once:

   ```bash
   cd backend
   npm install
   cd ..
   ```

3. Start the server from the project root:

   ```bash
   npm start
   ```

   You should see:

   ```
   MONGODB_URI not configured. Running with in-memory store.
   Server running on http://localhost:5000
   ```

4. Open **http://localhost:5000** in the browser and book an appointment.

After submitting, a popup confirms **"Appointment Submitted Successfully!"** with the
reference ID, doctor, date and time.

### Auto-fill and auto-submit (one-click demo)

Open the appointment page with the `auto=1` query parameter:

```
http://localhost:5000/?auto=1
```

The page fills the form with demo patient details, picks the first doctor, tomorrow's
date and the `10:00 AM` slot, then submits it automatically and shows the success popup —
no typing needed. Add the parameter to any URL, for example Live Server:
`http://127.0.0.1:5502/?auto=1`.

To make **every** page load auto-submit (without a parameter), set this in `script.js`:

```js
const ALWAYS_AUTO_BOOK = true;
```

Note: each visit/reload creates a new appointment, so use `?auto=1` rather than the
always-on switch for normal demos.

`npm run seed` is **not** related to auto-submitting — it only inserts the sample doctors
into MongoDB. Without a MongoDB URI it prints a message and exits; the in-memory doctor
list is used instead.

### Using VS Code Live Server instead

Live Server (port 5502 by default, see `.vscode/settings.json`) also works, as long as the
backend is running. The frontend automatically sends API requests to `http://localhost:5000`.

## Database

The backend works without a database (in-memory store, data is lost when the server stops).
To use MongoDB, edit `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/healthcareplus
CLIENT_ORIGIN=http://localhost:5502
```

Then load the sample doctors once:

```bash
npm run seed
```

## API

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| GET    | `/api/health`      | Server health check      |
| GET    | `/api/doctors`     | List / search doctors    |
| POST   | `/api/appointments`| Create an appointment    |
| GET    | `/api/appointments`| List appointments        |
| POST   | `/api/contact`     | Send a contact message   |
| GET    | `/api/contact`     | List contact messages    |

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `Failed to fetch` when booking | Start the backend with `npm start` (from the project root) and keep the terminal open. |
| `EADDRINUSE` / `Port 5000 is already in use` | A server is already running — just open `http://localhost:5000`, or free the port with `Stop-Process -Id (Get-NetTCPConnection -LocalPort 5000 -State Listen).OwningProcess -Force`. |
| `npm run seed` does nothing | It is only for MongoDB. Without `MONGODB_URI` there is nothing to seed. |
| Page opened with `file://` | Open it through the server (`http://localhost:5000`) or Live Server instead. |
=======
# Healthcare-
>>>>>>> origin/main
