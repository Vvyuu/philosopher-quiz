import React from 'react';
import LikertScale from './LikertScale.jsx';

function Question({ question, questionNumber, totalQuestions, selectedAnswer, onAnswer, onNext, onPrevious, canGoNext, canGoPrevious }) {
  const handleAnswer = (questionId, answerValue) => {
    onAnswer(questionId, answerValue);
  };

  return (
    <div className="card max-w-4xl mx-auto animate-fade-in">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-primary">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round((questionNumber / totalQuestions) * 100)}% complete
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question text */}
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {question.text}
        </h2>
        <p className="text-gray-600">
          Select how much you agree or disagree with this statement.
        </p>
      </div>

      {/* Likert Scale */}
      <div className="mb-12">
        <LikertScale
          questionId={question.id}
          selectedValue={selectedAnswer}
          onChange={handleAnswer}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className={`btn-secondary ${!canGoPrevious ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          ← Previous
        </button>

        <div className="text-center">
          <span className="text-sm text-gray-500">
            {selectedAnswer ? `Selected: ${scaleLabel(selectedAnswer)}` : 'Make a selection to continue'}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          className={`btn-primary ${!canGoNext ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {questionNumber === totalQuestions ? 'See Results' : 'Next →'}
        </button>
      </div>
    </div>
  );
}

function scaleLabel(value) {
  const labels = {
    1: 'Strongly Disagree',
    2: 'Disagree',
    3: 'Neutral',
    4: 'Agree',
    5: 'Strongly Agree',
  };
  return labels[value] || '';
}

export default Question;