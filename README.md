# Alzheimer Detection

AI-powered brain MRI screening assistant built with React, Node.js, and Google Gemini.

> **Important:** This application provides AI screening assistance only. It is **NOT** a medical diagnosis tool. Always consult a qualified healthcare professional for clinical decisions.

## Features

- Upload brain MRI images (JPG, PNG, WEBP)
- AI-powered screening via Google Gemini
- Stage prediction across four categories
- Confidence score and risk meter
- Detailed findings, summary, and recommendations
- Modern, responsive healthcare UI
- Production-ready security (Helmet, CORS, rate limiting)

## Tech Stack

| Layer    | Technologies                                              |
| -------- | --------------------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Axios      |
| Backend  | Node.js, Express, Multer, Helmet, Morgan, Rate Limiting   |
| AI       | Google Gemini API (`@google/generative-ai`)               |
| Deploy   | Vercel (frontend), Render (backend)                       |

## Project Structure

```
alzheimer-detection/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── api/              # Axios API client
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Home, Analysis, Results
│   │   └── utils/            # Constants and color coding
│   ├── vercel.json           # Vercel deployment config
│   └── .env.example
├── backend/                  # Express API server
│   ├── routes/               # API route handlers
│   ├── services/             # Gemini AI service
│   ├── middleware/           # Upload, rate limit, errors
│   ├── utils/                # Image validation
│   ├── render.yaml           # Render deployment config
│   └── .env.example
└── README.md
```

## Installation

### Prerequisites

- Node.js 18+
- npm
- Google Gemini API key ([Get one here](https://aistudio.google.com/apikey))

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set GEMINI_API_KEY
npm run dev
```

The API runs at `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env and set VITE_API_URL=http://localhost:5000
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment Variables

### Backend (`backend/.env`)

| Variable                  | Description                          | Default              |
| ------------------------- | ------------------------------------ | -------------------- |
| `PORT`                    | Server port                          | `5000`               |
| `NODE_ENV`                | Environment                          | `development`        |
| `GEMINI_API_KEY`          | Google Gemini API key                | *(required)*         |
| `CORS_ORIGIN`             | Allowed frontend origins (comma-sep) | `http://localhost:5173` |
| `GEMINI_MODEL`            | Gemini model name                    | `gemini-2.0-flash`   |
| `RATE_LIMIT_WINDOW_MS`    | Rate limit window (ms)               | `900000`             |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window              | `20`                 |
| `GEMINI_TIMEOUT_MS`       | AI request timeout (ms)              | `60000`              |

### Frontend (`frontend/.env`)

| Variable       | Description     | Default                 |
| -------------- | --------------- | ----------------------- |
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |

## API Documentation

### `GET /api/health`

Health check endpoint.

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2026-05-30T12:00:00.000Z",
  "service": "alzheimer-detection-api"
}
```

### `POST /api/analyze`

Upload a brain MRI image for AI screening analysis.

**Request:**
- Content-Type: `multipart/form-data`
- Field name: `image`
- Allowed formats: JPG, JPEG, PNG, WEBP
- Max size: 10 MB

**Success Response (200):**
```json
{
  "success": true,
  "prediction": "Non Demented",
  "confidence": 87.5,
  "risk_score": 15.0,
  "findings": ["Normal ventricular size", "No significant atrophy observed"],
  "summary": "The MRI shows characteristics within normal limits...",
  "recommendations": ["Consult a neurologist for comprehensive evaluation"]
}
```

**Prediction Classes:**
- `Non Demented`
- `Very Mild Demented`
- `Mild Demented`
- `Moderate Demented`

**Error Responses:**

| Status | Scenario                    |
| ------ | --------------------------- |
| 400    | Missing/invalid image file  |
| 429    | Rate limit exceeded         |
| 502    | Gemini API failure          |
| 503    | Missing API key             |
| 504    | Analysis timeout            |

## Deployment

### Backend — Render

1. Push code to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Connect your repository
4. Set **Root Directory** to `backend`
5. **Build Command:** `npm install`
6. **Start Command:** `npm start`
7. Add environment variables:
   - `GEMINI_API_KEY` — your Gemini API key
   - `CORS_ORIGIN` — your Vercel frontend URL (e.g., `https://your-app.vercel.app`)
   - `NODE_ENV` — `production`
8. Deploy

Alternatively, use the included `render.yaml` blueprint for one-click deployment.

### Frontend — Vercel

1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set **Root Directory** to `frontend`
4. **Framework Preset:** Vite
5. Add environment variable:
   - `VITE_API_URL` — your Render backend URL (e.g., `https://alzheimer-detection-api.onrender.com`)
6. Deploy

The included `vercel.json` handles SPA routing and security headers.

## Security

- **Helmet** — HTTP security headers
- **CORS** — Origin whitelist
- **Rate Limiting** — 20 analysis requests per 15 minutes
- **File Validation** — MIME type, extension, and magic byte checks
- **Size Limits** — 10 MB max upload, 1 KB JSON body limit
- **Input Sanitization** — AI response parsing with bounds checking

## Medical Disclaimer

This tool is designed for **research and educational screening purposes only**. It does not:

- Provide medical diagnoses
- Replace professional medical evaluation
- Constitute medical advice

AI-generated results may contain errors. Users should always seek guidance from qualified healthcare providers before making any health-related decisions.

## License

MIT
