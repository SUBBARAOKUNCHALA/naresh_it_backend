require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const questions = require('./questions');

const Submission = mongoose.model('Submission', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, unique: true, match: /^[6-9]\d{9}$/ },
  answers: [{ _id: false, questionId: Number, section: String, selected: Number, isCorrect: Boolean }],
  sectionScores: { Java: Number, React: Number, Aptitude: Number },
  violations: Number,
  score: Number,
  total: Number,
}, { timestamps: true }));

const app = express();
app.use((req, res, next) => {
  // Lets the frontend, hosted on another domain, call this API
  res.set('Access-Control-Allow-Origin', process.env.CLIENT_ORIGIN || '*');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json({ limit: '50kb' }));

app.get('/api/questions', (req, res) => {
  res.json(questions.map(({ answer, ...q }) => q));
});

app.post('/api/submit', async (req, res) => {
  const { name, email, phone, answers = {} } = req.body || {};
  if (![name, email, phone].every((v) => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ message: 'Name, email and phone are required.' });
  }

  const sectionScores = { Java: 0, React: 0, Aptitude: 0 };
  const graded = questions.map((q) => {
    const value = answers?.[q.id];
    const selected = Number.isInteger(value) && value >= 0 && value < q.options.length ? value : null;
    const isCorrect = selected === q.answer;
    if (isCorrect) sectionScores[q.section] += 1;
    return { questionId: q.id, section: q.section, selected, isCorrect };
  });

  try {
    await Submission.create({
      name, email, phone,
      answers: graded,
      sectionScores,
      violations: Number.isInteger(req.body.violations) ? req.body.violations : 0,
      score: graded.filter((a) => a.isCorrect).length,
      total: questions.length,
    });
    res.status(201).json({ message: 'Exam submitted successfully.' });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'This email or phone has already submitted the exam.' });
    if (err.name === 'ValidationError') return res.status(400).json({ message: 'Please check your details.' });
    console.error(err);
    res.status(500).json({ message: 'Could not save. Please try again.' });
  }
});

const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));

const port = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nareshit_exam')
  .then(() => app.listen(port, () => console.log(`Server running on http://localhost:${port}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });