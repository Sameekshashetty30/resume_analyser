require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const pdfParse = require('pdf-parse');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Multer setup - store in memory
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true);
    else cb(new Error('Only PDF files are allowed'), false);
  }
});

// Gemini AI setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper: build analysis prompt
function buildAnalysisPrompt(resumeText) {
  return `You are an expert ATS (Applicant Tracking System) and career coach. Analyze the following resume thoroughly.

Resume Text:
"""
${resumeText}
"""

Return ONLY a valid JSON object with NO markdown, NO backticks, NO extra text — just raw JSON:

{
  "atsScore": <integer 0-100>,
  "technicalSkills": [<array of strings>],
  "softSkills": [<array of strings>],
  "strengths": [<array of strings, each a complete sentence>],
  "weaknesses": [<array of strings, each a complete sentence>],
  "missingSkills": [<array of strings>],
  "improvementSuggestions": [<array of strings, each a complete actionable sentence>],
  "experienceLevel": "<Entry/Junior/Mid/Senior/Executive>",
  "topRoles": [<3 job roles this resume fits best>],
  "overallSummary": "<2-3 sentence summary of the candidate>"
}`;
}

function buildMatchPrompt(resumeText, jobDescription) {
  return `You are an expert ATS system. Compare the resume to the job description below.

Resume:
"""
${resumeText}
"""

Job Description:
"""
${jobDescription}
"""

Return ONLY a valid JSON object with NO markdown, NO backticks, NO extra text:

{
  "matchPercentage": <integer 0-100>,
  "matchedSkills": [<skills present in both resume and job description>],
  "missingSkills": [<skills required by job but missing from resume>],
  "matchedKeywords": [<important keywords found in both>],
  "missingKeywords": [<important keywords in job description not in resume>],
  "recommendations": [<array of specific actionable recommendations>],
  "hiringChance": "<Low/Medium/High/Very High>",
  "summary": "<2-3 sentence assessment of the match>"
}`;
}

// POST /api/analyze — analyze resume only
app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No PDF file uploaded' });

    // Extract text from PDF
    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text.trim();

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({ error: 'Could not extract text from PDF. Make sure it is not a scanned image.' });
    }

    // Call Gemini
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = buildAnalysisPrompt(resumeText);
    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    // Clean and parse JSON
    const cleaned = rawText.replace(/```json|```/g, '').trim();
    const analysis = JSON.parse(cleaned);

    res.json({ success: true, analysis, resumeText: resumeText.substring(0, 500) + '...' });
  } catch (err) {
    console.error('Analysis error:', err.message);
    if (err.message.includes('JSON')) {
      res.status(500).json({ error: 'AI returned invalid response. Please try again.' });
    } else {
      res.status(500).json({ error: err.message || 'Analysis failed' });
    }
  }
});

// POST /api/match — match resume against job description
app.post('/api/match', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No PDF file uploaded' });
    const { jobDescription } = req.body;
    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide a job description (at least 20 characters)' });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text.trim();

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({ error: 'Could not extract text from PDF.' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = buildMatchPrompt(resumeText, jobDescription);
    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    const cleaned = rawText.replace(/```json|```/g, '').trim();
    const matchResult = JSON.parse(cleaned);

    res.json({ success: true, matchResult });
  } catch (err) {
    console.error('Match error:', err.message);
    res.status(500).json({ error: err.message || 'Matching failed' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Resume Analyzer API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
