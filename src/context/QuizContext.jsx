import React, { createContext, useState, useContext, useCallback } from 'react';
import questions from '../data/questions.js';
import { getQuizResult } from '../utils/scoringLogic.js';

const QuizContext = createContext();

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}

export function QuizProvider({ children }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const totalQuestions = questions.length;

  const currentQuestion = questions[currentQuestionIndex];

  const progress = (Object.keys(answers).length / totalQuestions) * 100;

  const handleAnswer = useCallback((questionId, answerValue) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerValue,
    }));
  }, []);

  const goToNextQuestion = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex, totalQuestions]);

  const goToPreviousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const goToQuestion = useCallback((index) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentQuestionIndex(index);
    }
  }, [totalQuestions]);

  const submitQuiz = useCallback(() => {
    // Show loading state
    setIsLoading(true);

    // Simulate analysis delay
    setTimeout(() => {
      const quizResult = getQuizResult(questions, answers);
      setResult(quizResult);
      setIsLoading(false);
    }, 2000); // 2 second delay for dramatic effect
  }, [answers]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResult(null);
    setIsLoading(false);
  }, []);

  const value = {
    // State
    currentQuestionIndex,
    currentQuestion,
    answers,
    result,
    isLoading,
    totalQuestions,
    progress,

    // Actions
    handleAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    submitQuiz,
    resetQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

export default QuizContext;