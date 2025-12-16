const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: String,  // Use 'demo' for hackathon
  subjects: {
    type: Map,
    of: {
      score: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      weakTopics: [String],
      strongTopics: [String],
    }
  },
  lastQuiz: {
    subject: String,
    score: Number,
    date: String,
  },
});

module.exports = mongoose.model('Progress', progressSchema);