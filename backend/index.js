const express = require('express');
const cors = require('cors');
const connectDB = require('./db/connect');
require('dotenv').config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes — MUST BE EXACTLY LIKE THIS
app.use('/api/tutor', require('./routes/tutor'));
app.use('/api/quiz', require('./routes/quiz'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/voice', require('./routes/voice'));

app.get('/', (req, res) => {
  res.json({ message: "EduLift AI Pro Backend — WINNER EDITION — Running Perfectly!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});