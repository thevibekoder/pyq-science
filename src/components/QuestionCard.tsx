"use client";

import { useState } from "react";
import { Question } from "@/types";

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
}

export default function QuestionCard({
  question,
  index,
  total,
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correct_answer;

  const optionEntries = Object.entries(question.options).filter(
    ([, v]) => v && v.trim().length > 0
  );

  const handleSelect = (key: string) => {
    if (isAnswered) return;
    setSelectedOption(key);
    setShowExplanation(true);
  };

  const handleReset = () => {
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const getOptionStyle = (key: string) => {
    if (!isAnswered) {
      return "border-border hover:border-primary hover:bg-primary-light/30 cursor-pointer";
    }
    if (key === question.correct_answer) {
      return "border-success bg-success-light";
    }
    if (key === selectedOption && key !== question.correct_answer) {
      return "border-danger bg-danger-light";
    }
    return "border-border opacity-60";
  };

  const sectionColors: Record<string, string> = {
    Physics: "bg-blue-100 text-blue-800",
    Chemistry: "bg-purple-100 text-purple-800",
    Biology: "bg-green-100 text-green-800",
  };

  return (
    <div className="bg-white rounded-xl border border-border shadow-sm p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs font-mono text-muted">
          Q{index + 1}/{total}
        </span>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${sectionColors[question.section] || "bg-gray-100 text-gray-800"}`}
        >
          {question.section}
        </span>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
          {question.chapter}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-medium text-foreground mb-4 leading-relaxed">
        {question.question}
      </h3>

      <div className="space-y-2.5 mb-4">
        {optionEntries.map(([key, value]) => (
          <button
            key={key}
            onClick={() => handleSelect(key)}
            disabled={isAnswered}
            className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm sm:text-base flex items-start gap-3 ${getOptionStyle(key)}`}
          >
            <span className="shrink-0 w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold uppercase mt-0.5">
              {key}
            </span>
            <span className="flex-1">{value}</span>
            {isAnswered && key === question.correct_answer && (
              <svg
                className="w-5 h-5 text-success shrink-0 mt-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {isAnswered &&
              key === selectedOption &&
              key !== question.correct_answer && (
                <svg
                  className="w-5 h-5 text-danger shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {question.exams.map((exam, i) => (
          <span
            key={i}
            className="text-xs px-2 py-0.5 rounded bg-warning-light text-warning font-medium"
          >
            {exam}
          </span>
        ))}
      </div>

      {isAnswered && (
        <div className="mt-4">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold mb-3 ${isCorrect ? "bg-success-light text-success" : "bg-danger-light text-danger"}`}
          >
            {isCorrect ? "Correct!" : `Incorrect - Answer: (${question.correct_answer})`}
          </div>

          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="block text-sm text-primary font-medium hover:underline mb-2"
          >
            {showExplanation ? "Hide Explanation" : "Show Explanation"}
          </button>

          {showExplanation && question.explanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700 leading-relaxed">
              {question.explanation}
            </div>
          )}

          <button
            onClick={handleReset}
            className="mt-3 text-sm text-muted hover:text-foreground font-medium"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
