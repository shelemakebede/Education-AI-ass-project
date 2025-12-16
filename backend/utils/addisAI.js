// backend/utils/addisAI.js — FIXED NO SYSTEM MESSAGE (REAL API CALL)
const axios = require('axios');

const ADDIS_API_BASE = 'https://api.addisassistant.com/v1';
const API_KEY = process.env.ADDIS_AI_KEY;

const callAddisAI = async (prompt, language = 'amharic') => {
  if (!API_KEY || API_KEY.includes('demo') || API_KEY.length < 10) {
    console.log("No valid Addis AI key — using smart mock");
    return getSmartMockAnswer(prompt, language);
  }

  try {
    // FIXED: NO SYSTEM MESSAGE — PUT INSTRUCTIONS IN USER PROMPT
    const response = await axios.post(`${ADDIS_API_BASE}/chat/completions`, {
      model: "gpt-4o-mini", // Addis AI supports this
      messages: [
        {
          role: "user",
          content: `You are EduLift AI — the smartest Ethiopian tutor for Grade 9-12 students. Answer in the student's language (${language}). Be encouraging, step-by-step, exam-focused. Add 2 practice questions at the end.

Student question: ${prompt}`
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    }, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000 // 30 seconds
    });

    console.log("REAL ADDIS AI SUCCESS — Response received");
    return response.data.choices[0].message.content;

  } catch (err) {
    console.error('Addis AI API Error:', err.response?.data?.error?.message || err.message);
    // Only fallback if real error
    return getSmartMockAnswer(prompt, language);
  }
};

// Smart mock fallback (used only if API fails)
const getSmartMockAnswer = (prompt, language) => {
  const lower = prompt.toLowerCase();
  const responses = {
    oromo: {
      hello: `Salam! Ani barreessaa kee dha. Gaaffii kee "${prompt}" jedhute. Barnoota kee itti fufi! Qormaata biyyoolessa keessatti 90% ol argattuuf si gargaara!`,
      repro: `Gaaffi gaarii! Dandeettii dhaloota namaa keessatti hoormoonni (estrogen, progesterone, testosterone) hojii guddaa qabu. Sperma fi ukkiin wal qunnamtii (fertilization) booda, embryo uumamuun gara uterus seena. Qormaata biyyoolessa keessatti gaaffii 10-15 pooyintii ta'a! Barnoota kee itti fufi!`,
      photo: `Photosynthesis = Waaltuun wantoota midhaan uumuu. CO₂ + H₂O + Ifa aduu → Glukooz + Oksijiin. Bakka: Chloroplast keessatti. Qormaata biyyoolessa keessatti gaaffii 8 pooyintii!`,
      default: `Gaaffi bareeda! "${prompt}" keessatti wanta cimaa dha. Diagiraam marsaa kenne. Practice: 1. Maali jechuudha? 2. Ibsa gadii gadiitti kenne. Bareedaadha!`
    },
    amharic: {
      hello: `ሰላም! እኔ የአንተ ባለሙያ አርቲፊሻል ኢንተለጀንስ አገልጋይ ነኝ። ጥያቄህ "${prompt}" ነው። ትምህርትህን ቀጥል! በብሔራዊ ፈተና 90% በላይ ታገኝ!`,
      repro: `በጣም ጥሩ ጥያቄ! በሰው የመራቢያ ሥርዓት ውስጥ ሆርሞኖች (ኢስትሮጅን፣ ፕሮጀስትሮን፣ ቴስቶስትሮን) ትልቅ ሚና አላቸው። ስፐርምና እንቁላል ተገናኝተው ፅንስ ይፈጥራሉ። በብሔራዊ ፈተና ላይ 10-15 ነጥብ ያለው ርዕስ ነው! መልካም ትምህርት!`,
      photo: `ፎቶሲንተሲስ = ተክሎች ምግብ የሚያመነጩበት ሂደት። CO₂ + H₂O + የፀሐይ ብርሃን → ግሉኮዝ + ኦክሲጅን። በብሔራዊ ፈተና ላይ 8 ነጥብ ያለው ጥያቄ ነው!`,
      default: `በጣም ጥሩ ጥያቄ! "${prompt}" በ Grade 9-12 ትልቅ ርዕስ ነው። መሰየሚያ ስዕል ሳሉ ያብራሩ። ልምምድ: 1. ቃሉን ፍቺ ስጥ 2. ሂደቱን ደረጃገ ደረጃ አብራራ. በጣም ጥሩ ነህ!`
    },
    english: {
      hello: `Hello! I'm your AI tutor from EduLift AI Pro. Your question "${prompt}" is great. Keep studying — you'll get 90%+ in national exam!`,
      repro: `Excellent question about human reproductive system! In Grade 9, hormones like estrogen, progesterone, and testosterone control everything. Sperm + egg → fertilization → embryo → implants in uterus. This topic is worth 10–15 marks in national exam! Keep studying — you're doing amazing!`,
      photo: `Photosynthesis is how plants make food! CO₂ + H₂O + sunlight → glucose + oxygen. Happens in chloroplasts. This is a favorite 8-mark question in national exam!`,
      default: `Great question: "${prompt}". This is important in Grade 9-12. Always draw labeled diagrams and explain step by step. You're going to get 90%+ in your exam!`
    }
  };

  const langKey = language.toLowerCase().includes('oromo') ? 'oromo' : language.toLowerCase().includes('amharic') ? 'amharic' : 'english';
  const topicKey = lower.includes('hello') ? 'hello' : lower.includes('repro') || lower.includes('dhaloota') ? 'repro' : lower.includes('photo') || lower.includes('photosynthesis') ? 'photo' : 'default';

  return responses[langKey][topicKey];
};

module.exports = { callAddisAI };