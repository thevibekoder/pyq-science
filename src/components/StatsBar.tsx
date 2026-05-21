"use client";

import { Question } from "@/types";

interface StatsBarProps {
  questions: Question[];
}

export default function StatsBar({ questions }: StatsBarProps) {
  const physicCount = questions.filter((q) => q.section === "Physics").length;
  const chemCount = questions.filter((q) => q.section === "Chemistry").length;
  const bioCount = questions.filter((q) => q.section === "Biology").length;

  const years = questions.flatMap((q) => q.years);
  const minYear = years.length > 0 ? Math.min(...years) : 0;
  const maxYear = years.length > 0 ? Math.max(...years) : 0;

  const stats = [
    { label: "Total Questions", value: questions.length, color: "text-primary" },
    { label: "Physics", value: physicCount, color: "text-blue-600" },
    { label: "Chemistry", value: chemCount, color: "text-purple-600" },
    { label: "Biology", value: bioCount, color: "text-green-600" },
    { label: "Year Range", value: `${minYear}-${maxYear}`, color: "text-warning" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-lg border border-border p-3 text-center"
        >
          <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
          <div className="text-xs text-muted mt-0.5">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
