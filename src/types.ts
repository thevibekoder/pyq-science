export interface Question {
  id: number;
  question_number: number;
  question: string;
  options: Record<string, string>;
  correct_answer: string;
  exams: string[];
  exam_names: string[];
  years: number[];
  explanation: string;
  section: string;
  chapter: string;
}

export interface Filters {
  section: string;
  chapter: string;
  exam: string;
  year: string;
  search: string;
}
