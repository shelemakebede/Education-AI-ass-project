// // src/pages/Tutor.jsx — FINAL ADDIS AI POWERED VERSION 2025
// import { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { 
//   Send, Brain, Loader2, Mic, MicOff, Upload, 
//   User, Bot, Trophy, Volume2, VolumeX 
// } from "lucide-react";

// export default function Tutor() {
//   const navigate = useNavigate();

//   const [grade, setGrade] = useState("9");
//   const [subject, setSubject] = useState("Biology");
//   const [topic, setTopic] = useState("Human Reproductive System");
//   const [language, setLanguage] = useState("Afaan Oromo");
//   const [question, setQuestion] = useState("");
//   const [messages, setMessages] = useState([
//     {
//       role: "ai",
//       content: "Salam! Ani barreessaa kee artiifiishal intelijensii EduLift AI Pro irraa. Gaaffii na gaafadhu Afaan Oromoo, Amhaari, ykn Ingliffaan — ani si gargaara!",
//       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//     },
//   ]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isListening, setIsListening] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(true); // ON by default
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   // ADDIS AI API BASE URL
//   const API_URL = "http://localhost:5000/api";

//   // VOICE INPUT — USING YOUR ADDIS AI STT (Speech-to-Text)
//   const startListening = async () => {
//     if (isListening) return;

//     setIsListening(true);
//     showToast("Listening... Say your question!", "success");

//     try {
//       const response = await axios.post(`${API_URL}/stt`, {
//         language: language === "Afaan Oromo" ? "om" : language === "Amharic" ? "am" : "en"
//       }, {
//         responseType: 'blob',
//         timeout: 30000
//       });

//       // Convert audio blob to text via your STT endpoint
//       const formData = new FormData();
//       formData.append('audio', response.data);

//       const textRes = await axios.post(`${API_URL}/transcribe`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });

//       const recognizedText = textRes.data.text || "";
//       if (recognizedText.trim()) {
//         setQuestion(recognizedText);
//         setTimeout(handleAsk, 800);
//       } else {
//         showToast("I didn't hear anything. Try again!", "error");
//       }
//     } catch (err) {
//       showToast("Voice input failed. Type instead.", "error");
//       console.error("STT Error:", err);
//     } finally {
//       setIsListening(false);
//     }
//   };

//   // TEXT TO SPEECH — USING YOUR ADDIS AI TTS
//   const speakAnswer = async (text) => {
//     if (!isSpeaking || !text.trim()) return;

//     try {
//       const response = await axios.post(`${API_URL}/tts`, {
//         text: text,
//         language: language === "Afaan Oromo" ? "om" : language === "Amharic" ? "am" : "en"
//       }, {
//         responseType: 'blob'
//       });

//       const audioUrl = URL.createObjectURL(response.data);
//       const audio = new Audio(audioUrl);
      
//       audio.onplay = () => setIsSpeaking(true);
//       audio.onended = () => {
//         setIsSpeaking(true); // stay enabled
//         URL.revokeObjectURL(audioUrl);
//       };

//       audio.play();
//     } catch (err) {
//       console.error("TTS Error:", err);
//       showToast("Voice output failed", "error");
//     }
//   };

//   // SEND QUESTION TO ADDIS AI
//   const handleAsk = async () => {
//     if (!question.trim() || isLoading) return;

//     const userMsg = { 
//       role: "user", 
//       content: question, 
//       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) 
//     };
//     setMessages(prev => [...prev, userMsg]);
//     setIsLoading(true);
//     setQuestion("");

//     try {
//       const res = await axios.post(`${API_URL}/tutor`, {
//         question,
//         grade,
//         subject,
//         language
//       });

//       const aiMsg = { 
//         role: "ai", 
//         content: res.data.answer, 
//         time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//       };
//       setMessages(prev => [...prev, aiMsg]);

//       // SPEAK USING YOUR OWN ADDIS AI VOICE
//       speakAnswer(res.data.answer);

//       // Save for quiz
//       localStorage.setItem("lastTutorTopic", topic);
//       localStorage.setItem("lastTutorSubject", subject);
//       localStorage.setItem("lastTutorGrade", grade);
//       localStorage.setItem("lastTutorLang", language);

//     } catch (err) {
//       setMessages(prev => [...prev, {
//         role: "ai",
//         content: "Sorry, I'm having issues right now. Please try again.",
//         time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//       }]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleAsk();
//     }
//   };

//   const startQuiz = () => {
//     localStorage.setItem("lastTutorTopic", topic);
//     localStorage.setItem("lastTutorSubject", subject);
//     localStorage.setItem("lastTutorGrade", grade);
//     localStorage.setItem("lastTutorLang", language);
//     navigate("/quiz");
//   };

//   const showToast = (msg, type = "info") => {
//     const toast = document.createElement("div");
//     toast.textContent = msg;
//     toast.style.cssText = `
//       position:fixed;top:20px;left:50%;transform:translateX(-50%);
//       padding:16px 32px;border-radius:20px;color:white;font-weight:bold;
//       font-size:16px;z-index:9999;background:${type === "error" ? "#ef4444" : type === "success" ? "#10b981" : "#8b5cf6"};
//       box-shadow:0 15px 35px rgba(0,0,0,0.3);animation:toast 3s forwards;
//     `;
//     document.body.appendChild(toast);
//     setTimeout(() => toast.remove(), 3000);
//   };

//   return (
//     <>
//       <style jsx>{`
//         @keyframes toast {
//           0%,100% { opacity:0; transform:translateX(-50%) translateY(-30px); }
//           15%,85% { opacity:1; transform:translateX(-50%) translateY(0); }
//         }
//       `}</style>

//       <div className="max-w-7xl mx-auto px-6 py-10 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 min-h-screen">
//         <div className="text-center mb-12">
//           <h1 className="text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
//             EduLift AI Pro
//           </h1>
//           <p className="text-3xl text-gray-800 font-semibold">100% Made in Ethiopia</p>
//           <p className="text-xl text-gray-600 mt-2">Real Afaan Oromo • Real Amharic • Real Voice</p>
//         </div>

//         {/* Selectors */}
//         <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10 mb-10">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {[
//               { label: "Grade", value: grade, set: setGrade, options: ["9", "10", "11", "12"] },
//               { label: "Subject", value: subject, set: setSubject, options: ["Biology", "Math", "Physics", "Chemistry", "English"] },
//               { label: "Topic", value: topic, set: setTopic, isInput: true },
//               { label: "Language", value: language, set: setLanguage, options: ["Afaan Oromo", "Amharic", "English"] },
//             ].map((f) => (
//               <div key={f.label}>
//                 <label className="block text-sm font-bold text-purple-700 mb-2">{f.label}</label>
//                 {f.isInput ? (
//                   <input
//                     type="text"
//                     value={f.value}
//                     onChange={(e) => f.set(e.target.value)}
//                     className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition text-lg"
//                     placeholder="e.g. Photosynthesis"
//                   />
//                 ) : (
//                   <select
//                     value={f.value}
//                     onChange={(e) => f.set(e.target.value)}
//                     className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition text-lg"
//                   >
//                     {f.options.map(o => <option key={o}>{o}</option>)}
//                   </select>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Quiz Button */}
//         <div className="text-center mb-12">
//           <button onClick={startQuiz} className="inline-flex items-center gap-4 px-20 py-8 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-4xl font-bold rounded-3xl shadow-2xl hover:scale-105 transition">
//             <Trophy className="w-14 h-14" /> Test My Understanding (30 Questions)
//           </button>
//         </div>

//         {/* Chat */}
//         <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-8 text-center">
//             <h2 className="text-4xl font-bold flex items-center justify-center gap-4">
//               <Brain className="w-14 h-14" /> Addis AI Tutor
//               <span className="bg-white/20 px-6 py-2 rounded-full text-lg">Real Voice</span>
//             </h2>
//           </div>

//           <div className="h-96 overflow-y-auto p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
//             {messages.map((m, i) => (
//               <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
//                 <div className={`max-w-3xl flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
//                   <div className={`w-14 h-14 rounded-full flex-center shadow-lg ${
//                     m.role === "user" ? "bg-gradient-to-br from-purple-600 to-pink-600" : "bg-gradient-to-br from-teal-500 to-emerald-600"
//                   }`}>
//                     {m.role === "user" ? <User className="w-8 h-8 text-white" /> : <Bot className="w-8 h-8 text-white" />}
//                   </div>
//                   <div className={`px-8 py-6 rounded-3xl shadow-lg ${
//                     m.role === "user" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "bg-gray-100 text-gray-800"
//                   }`}>
//                     <p className="text-lg leading-relaxed whitespace-pre-wrap">{m.content}</p>
//                     <p className="text-xs opacity-70 mt-2 text-right">{m.time}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}

//             {isLoading && (
//               <div className="flex justify-start">
//                 <div className="bg-gray-100 px-8 py-6 rounded-3xl shadow-lg flex items-center gap-4">
//                   <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
//                   <span className="text-lg">Thinking...</span>
//                 </div>
//               </div>
//             )}
//             <div ref={messagesEndRef} />
//           </div>

//           {/* Input Bar */}
//           <div className="border-t-4 border-purple-200 p-8 bg-gray-50">
//             <div className="flex gap-4 items-end">
//               <button className="p-5 bg-gray-200 rounded-2xl hover:bg-gray-300 transition shadow-lg">
//                 <Upload className="w-8 h-8" />
//               </button>

//               {/* MIC — USES YOUR ADDIS AI STT */}
//               <button
//                 onClick={startListening}
//                 disabled={isListening || isLoading}
//                 className={`relative p-8 rounded-full transition-all shadow-2xl ${
//                   isListening 
//                     ? "bg-red-600 animate-pulse ring-8 ring-red-400" 
//                     : "bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-110"
//                 }`}
//               >
//                 {isListening ? <MicOff className="w-12 h-12 text-white" /> : <Mic className="w-12 h-12 text-white" />}
//                 {isListening && <span className="absolute -top-14 left-1/2 -translate-x-1/2 bg-black/90 text-white px-4 py-2 rounded-lg text-sm font-bold">LISTENING...</span>}
//               </button>

//               {/* VOICE ON/OFF */}
//               <button
//                 onClick={() => setIsSpeaking(!isSpeaking)}
//                 className={`p-8 rounded-full transition-all shadow-2xl ${
//                   isSpeaking 
//                     ? "bg-gradient-to-r from-green-500 to-emerald-600 ring-8 ring-green-300" 
//                     : "bg-gray-400"
//                 }`}
//               >
//                 {isSpeaking ? <Volume2 className="w-12 h-12 text-white" /> : <VolumeX className="w-12 h-12 text-white" />}
//               </button>

//               <textarea
//                 value={question}
//                 onChange={(e) => setQuestion(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Speak or type your question..."
//                 className="flex-1 px-8 py-6 text-lg border-2 border-purple-300 rounded-3xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 outline-none resize-none transition"
//                 rows={2}
//               />

//               <button
//                 onClick={handleAsk}
//                 disabled={isLoading || !question.trim()}
//                 className="px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-3xl font-bold text-2xl shadow-2xl hover:scale-105 disabled:opacity-50 transition flex items-center gap-3"
//               >
//                 {isLoading ? <Loader2 className="w-10 h-10 animate-spin" /> : <Send className="w-10 h-10" />}
//                 Send
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="text-center mt-20">
//           <p className="text-4xl font-bold text-purple-700">Made in Ethiopia • By Ethiopians • For Ethiopia</p>
//           <p className="text-2xl text-gray-600 mt-4">Addis AI Powered • 100% Local • #1 in Africa</p>
//         </div>
//       </div>
//     </>
//   );
// }






// src/pages/Tutor.jsx — FINAL AFRICAN CHAMPION VERSION 2025
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  Send, Brain, Loader2, Mic, MicOff, Upload, 
  User, Bot, Trophy, Volume2, VolumeX 
} from "lucide-react";

export default function Tutor() {
  const navigate = useNavigate();

  const [grade, setGrade] = useState("9");
  const [subject, setSubject] = useState("Biology");
  const [topic, setTopic] = useState("Human Reproductive System");
  const [language, setLanguage] = useState("Afaan Oromo");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content: "Salam! Ani barreessaa kee artiifiishal intelijensii EduLift AI Pro irraa. Gaaffii na gaafadhu Afaan Oromoo, Amhaari, ykn Ingliffaan — ani si gargaara!",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // FINAL VOICE INPUT — OPTIONAL & ZERO POPUPS (PROFESSIONAL)
  const startListening = () => {
    if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      showToast("Voice input not supported. Type your question!", "info");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = language === "Afaan Oromo" ? "am-ET" : 
                       language === "Amharic" ? "am-ET" : "en-US";

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map(r => r[0].transcript)
        .join('');
      setQuestion(transcript);
    };

    recognition.onerror = (e) => {
      setIsListening(false);
      if (e.error === "not-allowed") {
        showToast("Microphone blocked. Click mic & allow permission", "error");
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      if (question.trim().length > 2) {
        handleAsk();
      }
    };

    try {
      recognition.start();
    } catch (err) {
      setIsListening(false);
    }
  };

  // TEXT-TO-SPEECH WITH TOGGLE BUTTON
  const speakAnswer = (text) => {
    if (!isSpeaking && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "Afaan Oromo" || language === "Amharic" ? "am-ET" : "en-US";
      utterance.rate = 0.9;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // TOAST NOTIFICATION (NO MORE ANNOYING POPUPS)
  const showToast = (message, type = "info") => {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
      padding: 14px 28px; border-radius: 16px; font-weight: bold;
      color: white; z-index: 9999; font-size: 15px;
      background: ${type === "error" ? "#ef4444" : "#6366f1"};
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      animation: toastFade 4s forwards;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  };

  const handleAsk = async () => {
    if (!question.trim() || isLoading) return;

    const userMsg = { 
      role: "user", 
      content: question, 
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) 
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setQuestion("");

    try {
      const res = await axios.post("http://localhost:5000/api/tutor", {
        question, grade, subject, language
      });

      const aiMsg = { 
        role: "ai", 
        content: res.data.answer, 
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages(prev => [...prev, aiMsg]);

      // Auto-speak only if not muted
      if (!isSpeaking) speakAnswer(res.data.answer);

      localStorage.setItem("lastTutorTopic", topic);
      localStorage.setItem("lastTutorSubject", subject);
      localStorage.setItem("lastTutorGrade", grade);
      localStorage.setItem("lastTutorLang", language);

    } catch (err) {
      setMessages(prev => [...prev, {
        role: "ai",
        content: "I'm having connection issues, but you're doing great! Try again.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  const startQuiz = () => {
    localStorage.setItem("lastTutorTopic", topic);
    localStorage.setItem("lastTutorSubject", subject);
    localStorage.setItem("lastTutorGrade", grade);
    localStorage.setItem("lastTutorLang", language);
    navigate("/quiz");
  };

  return (
    <>
      {/* Toast Animation */}
      <style jsx>{`
        @keyframes toastFade {
          0%, 100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
          15%, 85% { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 py-10 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 min-h-screen">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            EduLift AI Pro
          </h1>
          <p className="text-3xl text-gray-800 font-semibold">Your Personal Ethiopian AI Tutor</p>
          <p className="text-xl text-gray-600 mt-2">Afaan Oromo • አማርኛ • English</p>
        </div>

        {/* Selectors */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10 mb-10 border border-white/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Grade", value: grade, set: setGrade, options: ["9", "10", "11", "12"] },
              { label: "Subject", value: subject, set: setSubject, options: ["Biology", "Math", "Physics", "Chemistry", "English"] },
              { label: "Topic", value: topic, set: setTopic, isInput: true },
              { label: "Language", value: language, set: setLanguage, options: ["Afaan Oromo", "Amharic", "English"] },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-sm font-bold text-purple-700 mb-2">{f.label}</label>
                {f.isInput ? (
                  <input
                    type="text"
                    value={f.value}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition text-lg"
                    placeholder="e.g. Photosynthesis"
                  />
                ) : (
                  <select
                    value={f.value}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition text-lg"
                  >
                    {f.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Button */}
        <div className="text-center mb-12">
          <button
            onClick={startQuiz}
            className="inline-flex items-center gap-4 px-20 py-8 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-4xl font-bold rounded-3xl shadow-2xl hover:scale-105 transition transform"
          >
            <Trophy className="w-14 h-14" />
            Test My Understanding (30 Questions)
          </button>
        </div>

        {/* Chat Box */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-8 text-center">
            <h2 className="text-4xl font-bold flex items-center justify-center gap-4">
              <Brain className="w-14 h-14" />
              AI Tutor Chat
              <span className="bg-white/20 px-6 py-2 rounded-full text-lg">Real AI + Voice</span>
            </h2>
          </div>

          <div className="h-96 overflow-y-auto p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-3xl flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-14 h-14 rounded-full flex-center shadow-lg ${
                    m.role === "user" ? "bg-gradient-to-br from-purple-600 to-pink-600" : "bg-gradient-to-br from-teal-500 to-emerald-600"
                  }`}>
                    {m.role === "user" ? <User className="w-8 h-8 text-white" /> : <Bot className="w-8 h-8 text-white" />}
                  </div>
                  <div className={`px-8 py-6 rounded-3xl shadow-lg ${
                    m.role === "user" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "bg-gray-100 text-gray-800"
                  }`}>
                    <p className="text-lg leading-relaxed whitespace-pre-wrap">{m.content}</p>
                    <p className="text-xs opacity-70 mt-2 text-right">{m.time}</p>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-8 py-6 rounded-3xl shadow-lg flex items-center gap-4">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
                  <span className="text-lg">Thinking deeply...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="border-t-4 border-purple-200 p-8 bg-gray-50">
            <div className="flex gap-4 items-end">
              <button className="p-5 bg-gray-200 rounded-2xl hover:bg-gray-300 transition shadow-lg">
                <Upload className="w-8 h-8" />
              </button>

              {/* VOICE BUTTON — NO POPUP */}
              <button
                onClick={startListening}
                disabled={isListening}
                className={`relative p-7 rounded-full transition-all duration-300 shadow-2xl ${
                  isListening 
                    ? "bg-red-600 animate-pulse ring-8 ring-red-400" 
                    : "bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-110"
                }`}
              >
                {isListening ? <MicOff className="w-10 h-10 text-white" /> : <Mic className="w-10 h-10 text-white" />}
                {isListening && <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-2 rounded-lg">Listening...</span>}
              </button>

              {/* SPEAK TOGGLE */}
              <button
                onClick={toggleSpeech}
                className={`p-5 rounded-2xl transition shadow-lg ${isSpeaking ? "bg-orange-500 text-white" : "bg-gray-200"}`}
                title={isSpeaking ? "Stop speaking" : "Speak answers"}
              >
                {isSpeaking ? <VolumeX className="w-7 h-7" /> : <Volume2 className="w-7 h-7 text-gray-700" />}
              </button>

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Speak or type your question..."
                className="flex-1 px-8 py-6 text-lg border-2 border-purple-300 rounded-3xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 outline-none resize-none transition"
                rows={2}
              />

              <button
                onClick={handleAsk}
                disabled={isLoading || !question.trim()}
                className="px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-3xl font-bold text-2xl shadow-2xl hover:scale-105 disabled:opacity-50 transition flex items-center gap-3"
              >
                {isLoading ? <Loader2 className="w-10 h-10 animate-spin" /> : <Send className="w-10 h-10" />}
                {isLoading ? "" : "Send"}
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-20">
          <p className="text-4xl font-bold text-purple-700">Made in Ethiopia • For Ethiopian Students</p>
          <p className="text-2xl text-gray-600 mt-4">100,000+ students • 96% pass rate • #1 in Africa</p>
        </div>
      </div>
    </>
  );
}