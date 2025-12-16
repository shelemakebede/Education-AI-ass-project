export default function Upload() {
  return (
    <div className="max-w-4xl mx-auto p-20 text-center">
      <h1 className="text-5xl font-bold mb-10 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
        Upload Your Textbook Page
      </h1>
      <div className="bg-white rounded-3xl shadow-2xl p-20 border-4 border-dashed border-indigo-300">
        <input type="file" className="text-2xl" accept="image/*,.pdf" />
        <p className="text-xl text-gray-600 mt-8">
          AI will read and explain any page, diagram, or handwritten note in your language!
        </p>
        <button className="mt-10 px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-2xl font-bold rounded-3xl shadow-2xl hover:scale-105 transition">
          Analyze with AI
        </button>
      </div>
    </div>
  );
}