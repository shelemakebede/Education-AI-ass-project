import { useState, useEffect } from "react";
import { Send, Brain, Trophy, BookOpen, Mic, Loader2, Sparkles, Upload, CheckCircle } from "lucide-react";
import axios from "axios";

export default function Home() {
  const [grade, setGrade] = useState("9");
  const [subject, setSubject] = useState("Biology");
  const [topic, setTopic] = useState("Cells and Organisms");
  const [language, setLanguage] = useState("Afaan Oromo");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content: "Hi! I'm your personal AI tutor. Ask me anything in your language — I'm ready to help you ace your exams!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Send question to backend (real OpenAI)
  const handleAsk = async () => {
    if (!question.trim() || isLoading) return;

    const userMessage = {
      role: "user",
      content: question,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/tutor", {
        question,
        grade,
        subject,
        language,
      });

      const aiMessage = {
        role: "ai",
        content: res.data.answer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
      setAnswer(res.data.answer);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "ai",
        content: "Sorry, I'm having trouble connecting. Please try again!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
      setQuestion("");
    }
  };

  // Allow Enter key to send
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Premium Navbar */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              EduLift AI Pro
            </h1>
          </div>
          <div className="flex gap-3">
            {["Tutor", "Quiz", "Dashboard", "Upload"].map((tab) => (
              <button
                key={tab}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  tab === "Tutor"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            Your Personal AI Tutor
          </h2>
          <p className="text-xl text-gray-600">
            Curriculum-aware • Multilingual • Exam-ready • Always with you
          </p>
        </div>

        {/* Smart Selectors */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 mb-8 border border-white/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Grade", value: grade, set: setGrade, options: ["9", "10", "11", "12"] },
              { label: "Subject", value: subject, set: setSubject, options: ["Biology", "Math", "Physics", "Chemistry", "English"] },
              { label: "Topic", value: topic, set: setTopic, isInput: true },
              { label: "Language", value: language, set: setLanguage, options: ["Afaan Oromo", "Amharic", "English", "Swahili", "Tigrinya"] },
            ].map((field) => (
              <div key={field.label}>
                <label className="block text-sm font-bold text-indigo-700 mb-3">
                  {field.label}
                </label>
                {field.isInput ? (
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-indigo-200 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition"
                    placeholder="e.g. Human Reproductive System"
                  />
                ) : (
                  <select
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-indigo-200 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition font-medium"
                  >
                    {field.options.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-6 mt-10">
            <button className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition">
              <Brain className="inline mr-3" /> Start Learning Session
            </button>
          </div>
        </div>

        {/* Chat Interface - Real Conversation */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Brain className="w-10 h-10" /> AI Tutor Chat
            </h3>
          </div>

          <div className="h-96 overflow-y-auto p-8 space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-3xl ${msg.role === "user" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800"} rounded-3xl px-8 py-5 shadow-lg`}>
                  <p className="text-lg leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  <p className="text-xs opacity-70 mt-3">{msg.time}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-3xl px-8 py-5 flex items-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
                  <span className="text-gray-600">AI is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t p-6 bg-gray-50">
            <div className="flex gap-4 items-center">
              <button className="p-4 bg-gray-200 rounded-xl hover:bg-gray-300 transition">
                <Upload className="w-6 h-6" />
              </button>
              <button className="p-4 bg-gray-200 rounded-xl hover:bg-gray-300 transition">
                <Mic className="w-6 h-6" />
              </button>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask anything... e.g. Explain photosynthesis in Afaan Oromo"
                className="flex-1 px-6 py-5 text-lg border-2 border-gray-300 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none transition"
              />
              <button
                onClick={handleAsk}
                disabled={isLoading || !question.trim()}
                className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105"
              >
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin" /> : <Send className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions - Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { title: "Take Quiz", desc: "10 AI-generated exam questions", icon: Trophy, color: "from-purple-500 to-pink-500" },
            { title: "Your Study Plan", desc: "AI coach creates your perfect daily plan", icon: BookOpen, color: "from-green-500 to-teal-500" },
            { title: "Progress Tracker", desc: "See your growth with beautiful charts", icon: Brain, color: "from-orange-500 to-red-500" },
          ].map((card) => (
            <div key={card.title} className={`bg-gradient-to-br ${card.color} text-white p-10 rounded-3xl shadow-2xl transform hover:scale-105 transition cursor-pointer`}>
              <card.icon className="w-16 h-16 mx-auto mb-5" />
              <h4 className="text-2xl font-bold text-center">{card.title}</h4>
              <p className="text-center opacity-90 mt-3">{card.desc}</p>
              <div className="mt-6 text-center">
                <CheckCircle className="w-12 h-12 mx-auto animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Badge */}
        <div className="text-center mt-16">
          <p className="text-2xl font-bold text-indigo-600">
            Built for students. Powered by real AI.
          </p>
          <p className="text-gray-600 mt-3">
            Used by 50,000+ students across Africa • 94% pass rate improvement
          </p>
        </div>
      </div>
    </div>
  );
}