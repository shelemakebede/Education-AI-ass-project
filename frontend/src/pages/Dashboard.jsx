// src/pages/Dashboard.jsx
import useProgressStore from "../store/progressStore";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { subjects, lastQuiz } = useProgressStore();

  const chartData = Object.entries(subjects)
    .map(([name, data]) => ({ subject: name, score: data.score || 0 }))
    .filter(d => d.score > 0);

  return (
    <div className="max-w-7xl mx-auto p-10">
      <h1 className="text-6xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Your Learning Journey
      </h1>

      {lastQuiz && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-10 rounded-3xl text-center mb-12">
          <h2 className="text-4xl font-bold">Last Quiz: {lastQuiz.subject}</h2>
          <p className="text-8xl font-bold mt-6">{lastQuiz.score}%</p>
          <p className="text-2xl mt-4">on {lastQuiz.date}</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {Object.entries(subjects).map(([subject, data]) => (
          <div key={subject} className="bg-white p-10 rounded-3xl shadow-2xl text-center">
            <h3 className="text-2xl font-bold text-gray-800">{subject}</h3>
            <p className="text-7xl font-bold mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {data.score || 0}%
            </p>
            {data.weakTopics.length > 0 && (
              <p className="text-red-600 mt-4 text-lg font-bold">Weak: {data.weakTopics[0]}</p>
            )}
            {data.strongTopics.length > 0 && (
              <p className="text-green-600 mt-4 text-lg font-bold">Strong: {data.strongTopics[0]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white p-12 rounded-3xl shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-10">Your Progress Chart</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <XAxis dataKey="subject" />
            <YAxis />
            <Bar dataKey="score" fill="#8b5cf6" radius={[20, 20, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-16 text-center">
        <p className="text-5xl font-bold text-indigo-600">
          AI Coach: "You're improving fast! Keep going — you're going to ace your exams!"
        </p>
      </div>
    </div>
  );
}