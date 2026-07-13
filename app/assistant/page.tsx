"use client";

import { useState } from "react";

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAssistant = () => {
    const q = question.toLowerCase();

    if (q.includes("rice")) {
      setAnswer(
        "Rice grows best in high humidity and sufficient rainfall."
      );
    } else if (q.includes("fertilizer")) {
      setAnswer(
        "Use balanced NPK fertilizer according to soil condition."
      );
    } else {
      setAnswer(
        "Please ask about crops, fertilizer, irrigation, or farming."
      );
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        AI Farming Assistant
      </h1>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a farming question..."
        className="border p-3 rounded-lg w-full"
      />

      <button
        onClick={askAssistant}
        className="mt-4 bg-green-700 text-white px-6 py-3 rounded-lg"
      >
        Ask
      </button>

      <div className="mt-6 bg-green-100 p-6 rounded-xl">
        {answer}
      </div>
    </div>
  );
}