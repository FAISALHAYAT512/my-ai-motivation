"use client";

import { useState } from "react";

// 50 pre-defined English topics
const topicsList = [
  "Success", "Hard Work", "Determination", "Perseverance", "Courage",
  "Discipline", "Motivation", "Focus", "Patience", "Gratitude",
  "Leadership", "Teamwork", "Innovation", "Creativity", "Mindset",
  "Learning", "Growth", "Passion", "Confidence", "Resilience",
  "Dreams", "Consistency", "Humility", "Inspiration", "Optimism",
  "Self-Belief", "Time Management", "Vision", "Strategy", "Challenge",
  "Adaptability", "Goal Setting", "Overcoming Fear", "Mindfulness", "Persistence",
  "Empathy", "Determination to Win", "Problem Solving", "Hard Choices", "Motivational Quotes",
  "Networking", "Self-Improvement", "Responsibility", "Commitment", "Energy",
  "Focus on Strengths", "Gratitude Practice", "Overcoming Failure", "Positive Thinking", "Success Habits"
];

// Offline generator function (VIP long motivational text)
function generateOfflineMotivation(topic: string): string {
  return `
Topic: ${topic}

Motivation:

In life, ${topic} is the key to achieving greatness. Every day you invest time and energy into this area, you move one step closer to your goals. Challenges will arise, and obstacles may try to stop you, but remember that true growth comes from pushing through difficulties. Embrace failures as lessons, stay disciplined, and never lose sight of your vision. Surround yourself with positivity, stay focused, and believe in your own potential. Success is not immediate, but with patience, persistence, and unwavering determination, you can achieve remarkable things. Let this motivation guide you to take action, inspire others, and create a life filled with accomplishment and satisfaction. Remember, every small step counts, and every effort you make today builds the foundation for a brighter future.
  `;
}

export default function MotivationGenerator() {
  const [selectedTopic, setSelectedTopic] = useState<string>(topicsList[0]);
  const [result, setResult] = useState<string>("");

  const handleGenerate = () => {
    const text = generateOfflineMotivation(selectedTopic);
    setResult(text);
  };

  return (
    <div className="w-full max-w-3xl bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-6 text-gray-800">
      <label className="block mb-2 font-semibold">Select a topic:</label>
      <select
        value={selectedTopic}
        onChange={(e) => setSelectedTopic(e.target.value)}
        className="w-full p-3 rounded-xl bg-white/30 focus:bg-white/40 outline-none mb-4 text-black"
      >
        {topicsList.map((topic, idx) => (
          <option key={idx} value={topic}>{topic}</option>
        ))}
      </select>

      <button
        onClick={handleGenerate}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition"
      >
        Generate Motivation
      </button>

      {result && (
        <div className="mt-6 bg-white/40 p-6 rounded-xl text-left text-black whitespace-pre-line">
          {result}
        </div>
      )}
    </div>
  );
}
