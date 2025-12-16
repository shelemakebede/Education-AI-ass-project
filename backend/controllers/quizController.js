// In tutorController.js, quizController.js — Replace callGPT with:
const { callAddisAI } = require('../utils/');
const answer = await callAddisAI(prompt, 'text', language.toLowerCase().includes('oromo') ? 'oromo' : 'amharic');