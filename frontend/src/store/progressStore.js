// src/store/progressStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useProgressStore = create(
  persist(
    (set) => ({
      subjects: {
        Biology: { score: 0, total: 0, weakTopics: [], strongTopics: [] },
        Math: { score: 0, total: 0, weakTopics: [], strongTopics: [] },
        Physics: { score: 0, total: 0, weakTopics: [], strongTopics: [] },
        Chemistry: { score: 0, total: 0, weakTopics: [], strongTopics: [] },
      },
      lastQuiz: null,

      updateScore: (subject, score, weak = [], strong = []) =>
        set((state) => ({
          subjects: {
            ...state.subjects,
            [subject]: {
              score: Math.round((state.subjects[subject].score * state.subjects[subject].total + score) / (state.subjects[subject].total + 30)),
              total: state.subjects[subject].total + 30,
              weakTopics: [...new Set([...state.subjects[subject].weakTopics, ...weak])],
              strongTopics: [...new Set([...state.subjects[subject].strongTopics, ...strong])],
            },
          },
          lastQuiz: { subject, score, date: new Date().toLocaleDateString() },
        })),
    }),
    {
      name: "edulift-progress",
    }
  )
);

export default useProgressStore;