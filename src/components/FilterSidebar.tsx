"use client";

import { Question, Filters } from "@/types";

interface FilterSidebarProps {
  questions: Question[];
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  filteredCount: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({
  questions,
  filters,
  onFilterChange,
  filteredCount,
  isOpen,
  onClose,
}: FilterSidebarProps) {
  const sections = [...new Set(questions.map((q) => q.section))].sort();

  const chaptersForSection = filters.section
    ? [
        ...new Set(
          questions
            .filter((q) => q.section === filters.section)
            .map((q) => q.chapter)
        ),
      ].sort()
    : [...new Set(questions.map((q) => q.chapter))].sort();

  const allExamNames = [
    ...new Set(questions.flatMap((q) => q.exam_names)),
  ].sort();

  const topExams = [
    "IAS (Pre)",
    "BPSC (Pre)",
    "UPPCS (Pre)",
    "MPPCS (Pre)",
    "RAS/RTS (Pre)",
    "Chhattisgarh PCS (Pre)",
    "Uttarakhand PCS (Pre)",
    "Jharkhand PCS (Pre)",
    "UPPCS (Mains)",
    "BPSC (Pre) (Re-Exam)",
    "UP Lower Sub (Pre)",
    "UP UDA/LDA (Pre)",
    "UP RO/ARO (Pre)",
  ].filter((e) => allExamNames.includes(e));

  const allYears = [
    ...new Set(questions.flatMap((q) => q.years)),
  ].sort((a, b) => b - a);

  const update = (key: keyof Filters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    if (key === "section") {
      newFilters.chapter = "";
    }
    onFilterChange(newFilters);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto h-full lg:h-auto w-80 bg-white border-r border-border p-5 overflow-y-auto transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Filters</h2>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded hover:bg-gray-100"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search questions..."
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold text-muted mb-1.5">
            Subject
          </label>
          <select
            value={filters.section}
            onChange={(e) => update("section", e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All Subjects</option>
            {sections.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold text-muted mb-1.5">
            Chapter
          </label>
          <select
            value={filters.chapter}
            onChange={(e) => update("chapter", e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All Chapters</option>
            {chaptersForSection.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold text-muted mb-1.5">
            Exam
          </label>
          <select
            value={filters.exam}
            onChange={(e) => update("exam", e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All Exams</option>
            {topExams.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-muted mb-1.5">
            Year
          </label>
          <select
            value={filters.year}
            onChange={(e) => update("year", e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All Years</option>
            {allYears.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted">
            <span className="font-bold text-primary">{filteredCount}</span>{" "}
            questions found
          </p>
          <button
            onClick={() =>
              onFilterChange({
                section: "",
                chapter: "",
                exam: "",
                year: "",
                search: "",
              })
            }
            className="mt-2 w-full py-2 text-sm text-primary border border-primary rounded-lg hover:bg-primary-light transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </aside>
    </>
  );
}
