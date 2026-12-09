# HealthCare+

A doctor appointment booking app. The Express backend serves both the API and the static frontend.

## Project structure

```
HealthcareProject-Kavi/          <-- repository root (render this folder)
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── backend/
│   ├── server.js
│   ├── seed.js
│   ├── store.js
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── .env
├── package.json                 <-- root package.json (start command here)
└── README.md
```

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:5000`.

## Deploy on Render

Create a **Web Service** from this GitHub repository with:

| Setting | Value |
| ------- | ----- |
| Root Directory | *(leave blank / repo root)* |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Port | auto (uses `process.env.PORT`) |

Add environment variable:

- `CLIENT_ORIGIN` = `*` (or your Render URL)

MongoDB is optional. Without a `MONGODB_URI`, the app uses an in-memory store.
