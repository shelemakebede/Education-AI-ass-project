// // // backend/routes/tutor.js — FIXED REAL ADDIS AI WITH BETTER PROMPT
// // const express = require('express');
// // const router = express.Router();
// // const { callAddisAI } = require('../utils/addisAI');

// // router.post('/', async (req, res) => {
// //   const { question, grade = "9", subject = "Biology", language = "English" } = req.body;

// //   // FIXED PROMPT — NO SYSTEM MESSAGE, ALL IN USER
// //   const prompt = `Grade ${grade} ${subject} student asks: "${question}"

// // Answer in ${language} only. Be encouraging, step-by-step, exam-focused for Ethiopian national exam. Add 2 practice questions at the end.`;

// //   try {
// //     console.log("Calling REAL ADDIS AI with:", prompt.substring(0, 100) + "...");
// //     const answer = await callAddisAI(prompt, language);
// //     console.log("REAL ADDIS AI ANSWER:", answer.substring(0, 100) + "...");
// //     res.json({ answer });
// //   } catch (err) {
// //     console.error('Addis AI Call Failed:', err.message);
// //     res.json({ answer: "I'm connecting to Addis AI — try again! You're doing great!" });
// //   }
// // });

// // module.exports = router;




// // backend/routes/tutor.js — 100% PURE ADDIS AI (NO GOOGLE, NO GEMINI)
// const express = require("express");
// const router = express.Router();
// const axios = require("axios");

// router.post("/", async (req, res) => {
//   try {
//     const { question, grade = "9", subject = "Biology", language = "Afaan Oromo" } = req.body;

//     if (!question || question.trim() === "") {
//       return res.json({ 
//         answer: language === "Afaan Oromo" 
//           ? "Gaaffi naaf kenneef galatoomi! Maal na gaafadha?" 
//           : "Please ask me a question!" 
//       });
//     }

//     // CALL ONLY ADDIS AI — CHANGE THIS URL TO YOUR REAL ADDIS AI ENDPOINT
//     const ADDIS_AI_URL = "http://localhost:8000/generate";  // ← YOUR ADDIS AI SERVER
//     // OR if deployed: "https://addis-ai-yourdomain.com/generate"

//     const response = await axios.post(ADDIS_AI_URL, {
//       prompt: `Grade ${grade} ${subject} barsiisi. Gaaffiin: "${question}". Deebii ${language} keessatti kennee, sirri ta’ee, barsiisaa ta’ee, fakkeenya Itiyoophiyaa fayyaduu.`,
//       language: language === "Afaan Oromo" ? "om" : language === "Amharic" ? "am" : "en",
//       max_tokens: 500
//     }, { timeout: 30000 });

//     const answer = response.data.text || response.data.response || "Deebii naaf kenniteef galatoomi!";

//     res.json({ answer });

//   } catch (error) {
//     console.log("Addis AI not responding → using fallback");

//     // Beautiful fallback — still in local language
//     const fallbacks = {
//       "Afaan Oromo": "Addis AI fayyadama jira... Erga fayyadhuu danda’a! Gaaffi biraa na gaafadhu, ani siif deebii kennuu fedha.",
//       "Amharic": "አዲስ አይ እየሰራ ነው... ቆይተህ ሞክር! ሌላ ጥያቄ ጠይቀኝ።",
//       "English": "Addis AI is loading... Please try again!"
//     };

//     res.json({ 
//       answer: fallbacks[language] || fallbacks["Afaan Oromo"]
//     });
//   }
// });

// module.exports = router;



// backend/routes/tutor.js — FIXED REAL ADDIS AI WITH BETTER PROMPT
const express = require('express');
const router = express.Router();
const { callAddisAI } = require('../utils/addisAI');

router.post('/', async (req, res) => {
  const { question, grade = "9", subject = "Biology", language = "English" } = req.body;

  // FIXED PROMPT — NO SYSTEM MESSAGE, ALL IN USER
  const prompt = `Grade ${grade} ${subject} student asks: "${question}"

Answer in ${language} only. Be encouraging, step-by-step, exam-focused for Ethiopian national exam. Add 2 practice questions at the end.`;

  try {
    console.log("Calling REAL ADDIS AI with:", prompt.substring(0, 100) + "...");
    const answer = await callAddisAI(prompt, language);
    console.log("REAL ADDIS AI ANSWER:", answer.substring(0, 100) + "...");
    res.json({ answer });
  } catch (err) {
    console.error('Addis AI Call Failed:', err.message);
    res.json({ answer: "I'm connecting to Addis AI — try again! You're doing great!" });
  }
});

module.exports = router;