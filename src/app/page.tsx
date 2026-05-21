import QuizApp from "@/components/QuizApp";
import questionsData from "@/data/questions.json";
import { Question } from "@/types";

export default function Home() {
  const questions = questionsData as Question[];

  return <QuizApp questions={questions} />;
}
