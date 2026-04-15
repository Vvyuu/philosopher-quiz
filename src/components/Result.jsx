import React from 'react';
import { useQuiz } from '../context/QuizContext.jsx';
import { getPhilosopherById } from '../data/philosophers.js';
import { getTopPhilosophers, calculateScores } from '../utils/scoringLogic.js';
import questions from '../data/questions.js';

function Result() {
  const { result, answers, resetQuiz } = useQuiz();
  const philosopher = getPhilosopherById(result.philosopherId);

  if (!philosopher) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">Error: Philosopher not found</h2>
          <button onClick={resetQuiz} className="btn-primary mt-4">
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  const scores = calculateScores(questions, answers);
  const topPhilosophers = getTopPhilosophers(scores, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-gray to-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Philosophical Soulmate
          </h1>
          <p className="text-lg text-gray-600">
            Based on your answers, here's the philosopher whose worldview aligns with yours.
          </p>
        </header>

        {/* Main result card */}
        <div className="card max-w-4xl mx-auto mb-12 animate-slide-up">
          {/* Philosopher nickname */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-3 rounded-full border border-primary/20">
              <span className="text-2xl md:text-3xl font-bold text-primary">
                {philosopher.nickname}
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Portrait placeholder */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-pastel-blue to-pastel-purple flex items-center justify-center shadow-medium">
                <div className="text-center">
                  <div className="text-6xl mb-2">🤔</div>
                  <p className="text-sm text-white/80">{philosopher.name}</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="inline-block px-3 py-1 bg-pastel-gray rounded-full text-sm font-medium">
                  Portrait
                </span>
              </div>
            </div>

            {/* Philosopher details */}
            <div className="flex-1">
              {/* Name and 3-word summary */}
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {philosopher.name}
              </h2>
              <div className="mb-6">
                <span className="text-xl font-semibold text-primary">
                  {philosopher.threeWordSummary}
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Why you match
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {philosopher.description}
                </p>
              </div>

              {/* Match strength */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Alignment Score</span>
                  <span className="font-bold text-primary">
                    {Math.round(scores[philosopher.id] * 10) / 10} points
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, (scores[philosopher.id] + 40) * 1.25))}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 philosophers */}
        <div className="card max-w-4xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Your Top Philosophical Matches
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topPhilosophers.map((philosopherRank, index) => {
              const phil = getPhilosopherById(philosopherRank.id);
              return (
                <div
                  key={philosopherRank.id}
                  className={`p-4 rounded-xl border ${index === 0 ? 'border-primary/30 bg-primary/5' : 'border-pastel-gray'}`}
                >
                  <div className="flex items-center mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index === 0 ? 'bg-primary text-white' : 'bg-pastel-gray text-gray-700'}`}>
                      {index + 1}
                    </div>
                    <h4 className="ml-3 font-bold text-gray-900">{phil.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{phil.threeWordSummary}</p>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-primary">
                      {Math.round(philosopherRank.score * 10) / 10} pts
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-4xl mx-auto">
          <button
            onClick={resetQuiz}
            className="btn-primary flex-1 sm:flex-none"
          >
            ↻ Retake Quiz
          </button>
          <button
            className="btn-secondary flex-1 sm:flex-none"
            onClick={() => window.print()}
          >
            🖨️ Print Result
          </button>
          <button
            className="btn-secondary flex-1 sm:flex-none"
            onClick={() => {
              const shareText = `I got ${philosopher.nickname} (${philosopher.name}) on the Philosophical Soulmate Quiz!`;
              navigator.clipboard.writeText(shareText);
              alert('Result copied to clipboard!');
            }}
          >
            📋 Share Result
          </button>
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            Remember: This quiz is for fun and self-reflection, not a definitive psychological assessment.
            Philosophy is about asking questions, not having all the answers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Result;