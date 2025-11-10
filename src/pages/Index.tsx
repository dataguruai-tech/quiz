import { useState } from "react";
import QuizIntro from "@/components/quiz/QuizIntro";
import QuizContainer from "@/components/quiz/QuizContainer";
import QuizResults from "@/components/quiz/QuizResults";

export type QuizData = {
  // Блок A
  businessDescription: string;
  mainGoal: string;
  mainServices: string;
  mostProfitable: string;
  uniqueness: string;
  
  // Блок Б
  idealClient: string;
  clientProblem: string;
  clientSource: string;
  
  // Блок В
  competitor1Url: string;
  competitor1Likes: string;
  competitor1Dislikes: string;
  competitor2Url: string;
  competitor2Likes: string;
  competitor2Dislikes: string;
  exampleSites: string;
  
  // Блок Г
  targetAction: string;
  requiredPages: string;
  specialFeatures: string[];
  
  // Блок Д
  hasBranding: string;
  brandingFiles: string;
  siteVibe: string[];
  contentSource: string;
  
  // Блок Е
  hasDomain: string;
  domainName: string;
  budget: string;
  deadline: string;
  contactPerson: string;
  
  // Контактная информация
  clientName: string;
  clientEmail: string;
  clientPhone: string;
};

const Index = () => {
  const [stage, setStage] = useState<"intro" | "quiz" | "results">("intro");
  const [quizData, setQuizData] = useState<Partial<QuizData>>({});

  const handleStart = () => {
    setStage("quiz");
  };

  const handleComplete = (data: QuizData) => {
    setQuizData(data);
    setStage("results");
  };

  const handleRestart = () => {
    setQuizData({});
    setStage("intro");
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {stage === "intro" && <QuizIntro onStart={handleStart} />}
      {stage === "quiz" && <QuizContainer onComplete={handleComplete} />}
      {stage === "results" && <QuizResults data={quizData as QuizData} onRestart={handleRestart} />}
    </div>
  );
};

export default Index;
