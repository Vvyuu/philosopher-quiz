import React from 'react';
import { useQuiz } from '../context/QuizContext.jsx';
import Question from './Question.jsx';
import Loading from './Loading.jsx';
import Result from './Result.jsx';

function Quiz() {
  const {
    currentQuestionIndex,
    currentQuestion,
    answers,
    result,
    isLoading,
    totalQuestions,
    handleAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    submitQuiz,
  } = useQuiz();

  const selectedAnswer = answers[currentQuestion.id];

  // If result is ready, show result page
  if (result) {
    return <Result />;
  }

  // If loading (after submit), show loading animation
  if (isLoading) {
    return <Loading />;
  }

  // Determine if we can proceed to next question (requires answer)
  const canGoNext = !!selectedAnswer;
  const canGoPrevious = currentQuestionIndex > 0;

  const handleQuestionAnswer = (questionId, answerValue) => {
    handleAnswer(questionId, answerValue);
  };

  const handleNext = () => {
    if (currentQuestionIndex === totalQuestions - 1) {
      // Last question - submit quiz
      submitQuiz();
    } else {
      goToNextQuestion();
    }
  };

  const handlePrevious = () => {
    goToPreviousQuestion();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Philosophical Soulmate Quiz
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover which philosopher matches your worldview. Answer honestly—your inner philosopher awaits!
          </p>
        </header>

        {/* Question */}
        <Question
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={totalQuestions}
          selectedAnswer={selectedAnswer}
          onAnswer={handleQuestionAnswer}
          onNext={handleNext}
          onPrevious={handlePrevious}
          canGoNext={canGoNext}
          canGoPrevious={canGoPrevious}
        />

        {/* Quiz instructions */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            <strong>Tip:</strong> There are no right or wrong answers—just your honest perspective.
            You can change your answer anytime before submitting.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Quiz;