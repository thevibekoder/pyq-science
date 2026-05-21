"use client";

import { useState, useMemo, useCallback } from "react";
import { Question, Filters } from "@/types";
import FilterSidebar from "./FilterSidebar";
import QuestionCard from "./QuestionCard";
import StatsBar from "./StatsBar";

const QUESTIONS_PER_PAGE = 20;

interface QuizAppProps {
  questions: Question[];
}

export default function QuizApp({ questions }: QuizAppProps) {
  const [filters, setFilters] = useState<Filters>({
    section: "",
    chapter: "",
    exam: "",
    year: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mode, setMode] = useState<"browse" | "quiz">("browse");
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (filters.section && q.section !== filters.section) return false;
      if (filters.chapter && q.chapter !== filters.chapter) return false;
      if (
        filters.exam &&
        !q.exam_names.some((e) =>
          e.toLowerCase().includes(filters.exam.toLowerCase())
        )
      )
        return false;
      if (
        filters.year &&
        !q.years.includes(parseInt(filters.year))
      )
        return false;
      if (filters.search) {
        const s = filters.search.toLowerCase();
        if (
          !q.question.toLowerCase().includes(s) &&
          !q.explanation.toLowerCase().includes(s)
        )
          return false;
      }
      return true;
    });
  }, [questions, filters]);

  const totalPages = Math.ceil(filteredQuestions.length / QUESTIONS_PER_PAGE);
  const paginatedQuestions = filteredQuestions.slice(
    (page - 1) * QUESTIONS_PER_PAGE,
    page * QUESTIONS_PER_PAGE
  );

  const handleFilterChange = useCallback((newFilters: Filters) => {
    setFilters(newFilters);
    setPage(1);
    setQuizIndex(0);
    setScore({ correct: 0, total: 0 });
  }, []);

  const startQuiz = () => {
    setMode("quiz");
    setQuizIndex(0);
    setScore({ correct: 0, total: 0 });
  };

  const currentQuizQuestion = filteredQuestions[quizIndex];

  return (
    <div className="flex flex-1">
      <FilterSidebar
        questions={questions}
        filters={filters}
        onFilterChange={handleFilterChange}
        filteredCount={filteredQuestions.length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 min-w-0">
        <div className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4h18M3 12h18M3 20h18"
                />
              </svg>
            </button>

            <h1 className="text-lg sm:text-xl font-bold text-foreground truncate">
              General Science PYQ
            </h1>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setMode("browse")}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  mode === "browse"
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-gray-100"
                }`}
              >
                Browse
              </button>
              <button
                onClick={startQuiz}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  mode === "quiz"
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-gray-100"
                }`}
              >
                Quiz Mode
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 max-w-4xl mx-auto">
          <div className="mb-6">
            <StatsBar questions={filteredQuestions} />
          </div>

          {mode === "browse" ? (
            <>
              <div className="space-y-4">
                {paginatedQuestions.map((q, i) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    index={(page - 1) * QUESTIONS_PER_PAGE + i}
                    total={filteredQuestions.length}
                  />
                ))}
              </div>

              {filteredQuestions.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-lg text-muted">
                    No questions match your filters.
                  </p>
                  <button
                    onClick={() =>
                      handleFilterChange({
                        section: "",
                        chapter: "",
                        exam: "",
                        year: "",
                        search: "",
                      })
                    }
                    className="mt-3 text-primary font-medium hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8 pb-8">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 rounded-lg border border-border text-sm font-medium disabled:opacity-40 hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-muted px-3">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 rounded-lg border border-border text-sm font-medium disabled:opacity-40 hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div>
              {currentQuizQuestion ? (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-sm text-muted">
                      Question {quizIndex + 1} of {filteredQuestions.length}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-success font-semibold">
                        Correct: {score.correct}
                      </span>
                      <span className="text-danger font-semibold">
                        Wrong: {score.total - score.correct}
                      </span>
                      {score.total > 0 && (
                        <span className="text-muted">
                          ({Math.round((score.correct / score.total) * 100)}%)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{
                        width: `${((quizIndex + 1) / filteredQuestions.length) * 100}%`,
                      }}
                    />
                  </div>

                  <QuizQuestionCard
                    key={currentQuizQuestion.id}
                    question={currentQuizQuestion}
                    onAnswer={(correct) => {
                      setScore((s) => ({
                        correct: s.correct + (correct ? 1 : 0),
                        total: s.total + 1,
                      }));
                    }}
                    onNext={() => setQuizIndex((i) => i + 1)}
                    hasNext={quizIndex < filteredQuestions.length - 1}
                  />
                </>
              ) : (
                <div className="text-center py-16 bg-white rounded-xl border border-border">
                  <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
                  <div className="text-5xl font-bold text-primary mb-2">
                    {score.total > 0
                      ? Math.round((score.correct / score.total) * 100)
                      : 0}
                    %
                  </div>
                  <p className="text-muted mb-6">
                    {score.correct} correct out of {score.total} questions
                  </p>
                  <button
                    onClick={startQuiz}
                    className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Restart Quiz
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function QuizQuestionCard({
  question,
  onAnswer,
  onNext,
  hasNext,
}: {
  question: Question;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
  hasNext: boolean;
}) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answered, setAnswered] = useState(false);

  const isCorrect = selectedOption === question.correct_answer;

  const optionEntries = Object.entries(question.options).filter(
    ([, v]) => v && v.trim().length > 0
  );

  const handleSelect = (key: string) => {
    if (answered) return;
    setSelectedOption(key);
    setAnswered(true);
    setShowExplanation(true);
    onAnswer(key === question.correct_answer);
  };

  const getOptionStyle = (key: string) => {
    if (!answered) {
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
            disabled={answered}
            className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm sm:text-base flex items-start gap-3 ${getOptionStyle(key)}`}
          >
            <span className="shrink-0 w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold uppercase mt-0.5">
              {key}
            </span>
            <span className="flex-1">{value}</span>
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

      {answered && (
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
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700 leading-relaxed mb-4">
              {question.explanation}
            </div>
          )}

          {hasNext && (
            <button
              onClick={onNext}
              className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Next Question →
            </button>
          )}
          {!hasNext && (
            <button
              onClick={onNext}
              className="px-6 py-2.5 bg-success text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              See Results
            </button>
          )}
        </div>
      )}
    </div>
  );
}
