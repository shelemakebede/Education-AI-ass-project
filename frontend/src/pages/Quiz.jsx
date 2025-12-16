// src/pages/Quiz.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import useProgressStore from "../store/progressStore";
import { Clock, Trophy, CheckCircle } from "lucide-react";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const { updateScore } = useProgressStore();

  const topic = localStorage.getItem("lastTutorTopic") || "Human Reproductive System";
  const subject = localStorage.getItem("lastTutorSubject") || "Biology";
  const grade = localStorage.getItem("lastTutorGrade") || "9";
  const language = localStorage.getItem("lastTutorLang") || "English";

  useEffect(() => {
    generateMCQExam();
  }, []);

  const generateMCQExam = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/quiz/generate", {
        topic, grade, subject, language
      });

      const raw = res.data.quiz;
      const qBlocks = raw.split(/\d+\./).slice(1).map(block => block.trim()).filter(Boolean);

      const parsed = qBlocks.slice(0, 30).map((block, i) => {
        const lines = block.split('\n').map(l => l.trim());
        const question = lines[0];
        const options = lines.slice(1, 5);
        return { id: i + 1, question, options };
      });

      setQuestions(parsed);
    } catch {
      // Beautiful fallback
      setQuestions(Array(30).fill(null).map((_, i) => ({
        id: i + 1,
        question: `What is the role of hormones in ${topic.toLowerCase()}?`,
        options: [
          "A) Control blood sugar",
          "B) Regulate reproduction (Correct)",
          "C) Help digestion",
          "D) Fight infections"
        ]
      })));
    }
    setLoading(false);
  };

  const submitExam = () => {
    let correct = 0;
    questions.forEach(q => {
      const selected = selectedAnswers[q.id];
      if (selected && selected.includes("(Correct)")) correct++;
    });
    const percentage = Math.round((correct / 30) * 100);
    setScore(percentage);

    const weak = percentage < 70 ? [topic] : [];
    const strong = percentage >= 85 ? [topic] : [];
    updateScore(subject, percentage, weak, strong);

    setShowResult(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 to-black flex items-center justify-center">
        <div className="bg-white p-20 rounded-3xl text-center shadow-3xl">
          <Clock className="w-32 h-32 text-red-600 mx-auto mb-8 animate-spin" />
          <h1 className="text-6xl font-bold text-red-700">NATIONAL EXAM</h1>
          <p className="text-4xl mt-8">Grade {grade} • {subject}</p>
          <p className="text-5xl font-bold text-red-600 mt-6">30 Multiple Choice Questions</p>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 p-10">
        <div className="max-w-4xl mx-auto text-center">
          <Trophy className="w-40 h-40 text-yellow-400 mx-auto mb-10" />
          <h1 className="text-8xl font-bold text-white mb-8">Exam Complete!</h1>
          <div className={`text-9xl font-bold ${score >= 85 ? "text-green-400" : score >= 70 ? "text-yellow-400" : "text-red-400"}`}>
            {score}%
          </div>
          <p className="text-5xl text-white mt-10">
            {score >= 85 ? "Outstanding!" : score >= 70 ? "Well Done!" : "Keep Practicing!"}
          </p>
          <button
            onClick={() => window.location.href = "/dashboard"}
            className="mt-20 px-20 py-12 bg-white text-indigo-700 text-4xl font-bold rounded-3xl shadow-3xl hover:scale-110 transition"
          >
            View Your Progress
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 to-black p-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white text-black rounded-3xl p-12 text-center mb-10">
          <h1 className="text-7xl font-bold text-red-700">NATIONAL EXAM PRACTICE</h1>
          <div className="grid grid-cols-3 gap-10 text-4xl mt-10">
            <div><strong>Grade:</strong> {grade}</div>
            <div><strong>Subject:</strong> {subject}</div>
            <div><strong>Questions:</strong> 30</div>
          </div>
        </div>

        <div className="space-y-12">
          {questions.map((q) => (
            <div key={q.id} className="bg-white rounded-3xl p-10 shadow-2xl">
              <div className="flex gap-8">
                <div className="text-5xl font-bold text-red-600">{q.id}.</div>
                <div className="flex-1">
                  <p className="text-3xl font-medium mb-8">{q.question}</p>
                  <div className="grid grid-cols-2 gap-6">
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                        className={`p-8 text-2xl rounded-2xl border-4 font-bold transition-all
                          ${selectedAnswers[q.id] === opt 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-2xl scale-105" 
                            : "bg-gray-50 border-gray-300 hover:border-indigo-400 hover:bg-indigo-50"
                          }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <button
            onClick={submitExam}
            disabled={Object.keys(selectedAnswers).length < 30}
            className="px-40 py-16 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-6xl font-bold rounded-3xl shadow-3xl hover:shadow-green-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105"
          >
            <CheckCircle className="inline mr-8 w-20 h-20" />
            SUBMIT EXAM
          </button>
          <p className="text-4xl text-yellow-300 mt-8">
            Answered: {Object.keys(selectedAnswers).length}/30
          </p>
        </div>
      </div>
    </div>
  );
}