# 🚀 ResumeAI — AI-Powered Resume Analyzer

A visually stunning, AI-powered resume analysis web app built with React, Node.js, and Google Gemini.

---

## 📁 Folder Structure

```
resume-analyzer/
├── backend/
│   ├── server.js          # Express server + API routes
│   ├── package.json
│   └── .env.example       # Copy to .env and add your Gemini API key
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ScoreRing.js     # Animated SVG score ring
│   │   │   └── AnimatedBar.js   # Animated progress bar
│   │   ├── pages/
│   │   │   ├── LandingPage.js
│   │   │   ├── UploadPage.js
│   │   │   └── ResultsPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Get a Gemini API Key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Create an API key (free tier available)

---

### 2. Backend Setup

```bash
cd backend

# Copy env example and add your key
cp .env.example .env
# Edit .env and set GEMINI_API_KEY=your_key_here

# Install dependencies
npm install

# Start the server
npm run dev        # development (with nodemon)
# or
npm start          # production
```

Backend runs on: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start React dev server
npm start
```

Frontend runs on: `http://localhost:3000`

> The frontend proxies API calls to port 5000 automatically (set in package.json).

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/analyze` | Analyze a resume PDF |
| POST | `/api/match` | Match resume against job description |

### `/api/analyze`
- Body: `multipart/form-data`
- Field: `resume` (PDF file)

### `/api/match`
- Body: `multipart/form-data`
- Fields: `resume` (PDF file), `jobDescription` (string)

---

## 🎨 Features

- **Landing Page** — Hero section, feature grid, stats, CTA
- **Upload Page** — Drag-and-drop PDF upload, mode selector (Full Analysis vs Job Match)
- **Results Page** — Animated ATS score ring, skill tags, progress bars, strengths/weaknesses, suggestions

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router, Framer Motion |
| Styling | Pure CSS (glassmorphism, dark mode) |
| Backend | Node.js, Express |
| File Upload | Multer |
| PDF Parsing | pdf-parse |
| AI | Google Gemini 1.5 Flash |

---

## 💡 Tips

- Use a PDF with selectable text (not a scanned image)
- The free Gemini API tier is usually sufficient for demos
- For best results, use a well-formatted resume with clear sections
