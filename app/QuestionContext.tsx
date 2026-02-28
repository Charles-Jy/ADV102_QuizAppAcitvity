import React, { createContext, ReactNode, useContext, useState } from "react";

export interface Question {
  id: number;
  type: "multiple" | "truefalse" | "checkbox";
  question: string;
  choices: {
    A: string;
    B: string;
    C?: string;
    D?: string;
  };
  answer: string | string[];
}

export type QuestionContextType = {
  customQuestions: Question[];
  addQuestion: (question: Question) => void;
  removeQuestion: (id: number) => void;
};

const QuestionContext = createContext<QuestionContextType | undefined>(
  undefined,
);

export const QuestionProvider = ({ children }: { children: ReactNode }) => {
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);

  const addQuestion = (question: Question) => {
    setCustomQuestions((prev) => [...prev, question]);
  };

  const removeQuestion = (id: number) => {
    setCustomQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <QuestionContext.Provider
      value={{ customQuestions, addQuestion, removeQuestion }}
    >
      {children}
    </QuestionContext.Provider>
  );
};

export const useQuestions = () => {
  const context = useContext(QuestionContext);
  if (!context) {
    throw new Error("useQuestions must be used within a QuestionProvider");
  }
  return context;
};
