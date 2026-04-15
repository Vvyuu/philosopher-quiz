import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTranslation, getQuestionText, getPhilosopherData, englishQuestions as questions } from './translations.js';
import { getQuizResult } from './utils/scoringLogic.js';
import LikertScale from './components/LikertScale.jsx';
import Loading from './components/Loading.jsx';

// Language options
const LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'zh', label: '中文' },
  { id: 'ka', label: '卡语 ✨' },
];

function App() {
  // State
  const [language, setLanguage] = useState('en');
  const [view, setView] = useState('landing'); // 'landing', 'quiz', 'result'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestion?.id];

  // Get translation data for current language
  const t = getTranslation(language);

  // Handle language change
  const handleLanguageChange = (langId) => {
    setLanguage(langId);
  };

  // Start quiz
  const handleStartQuiz = () => {
    setView('quiz');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  // Handle answer selection
  const handleAnswer = (questionId, answerValue) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerValue,
    }));
  };

  // Navigate to next question
  const goToNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Last question - submit
      handleSubmit();
    }
  };

  // Navigate to previous question
  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // Submit quiz and calculate result
  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      const quizResult = getQuizResult(questions, answers);
      setResult(quizResult);
      setIsLoading(false);
      setView('result');
    }, 2000);
  };

  // Retake quiz
  const handleRetake = () => {
    setView('landing');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  // Determine if we can proceed (answer selected)
  const canGoNext = !!selectedAnswer;
  const canGoPrevious = currentQuestionIndex > 0;

  // Ka mode special styling
  const isKaMode = language === 'ka';

  // Update body class for Ka mode
  useEffect(() => {
    if (isKaMode) {
      document.body.classList.add('ka-mode');
    } else {
      document.body.classList.remove('ka-mode');
    }
    return () => {
      document.body.classList.remove('ka-mode');
    };
  }, [isKaMode]);

  // Render landing page
  if (view === 'landing') {
    return (
      <motion.div
        className="min-h-screen flex flex-col items-center justify-center p-6"
        animate={{ backgroundColor: isKaMode ? '#fdf2f8' : '#f9fafb' }}
        transition={{ duration: 0.5 }}
      >
        {/* Bubble background */}
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl w-full text-center"
        >
          {/* Language switcher */}
          <div className="flex justify-end mb-8">
            <div className="inline-flex rounded-xl bg-white p-1 shadow-soft border border-gray-200">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => handleLanguageChange(lang.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${language === lang.id ? 'bg-primary text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {t.landingTitle}
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            {t.landingDescription}
          </p>

          {/* Start button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartQuiz}
            className="btn-primary text-lg px-8 py-4"
          >
            {t.startButton}
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  // Render quiz (question) view
  if (view === 'quiz') {
    // Loading state after submit
    if (isLoading) {
      return <Loading language={language} />;
    }

    return (
      <motion.div
        className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8"
        animate={{ backgroundColor: isKaMode ? '#fdf2f8' : '#f9fafb' }}
        transition={{ duration: 0.5 }}
      >
        {/* Bubble background */}
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-6xl"
          >
            {/* Header with language switcher */}
            <div className="flex justify-between items-center mb-8">
              <div className="text-sm text-gray-500">
                {t.languageName}
              </div>
              <div className="inline-flex rounded-xl bg-white p-1 shadow-soft border border-gray-200">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${language === lang.id ? 'bg-primary text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-primary">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}% complete
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question text */}
            <div className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {getQuestionText(currentQuestion.id, language)}
              </h2>
              <p className="text-gray-600">
                {t.likertLabels ? 'Select how much you agree or disagree with this statement.' : ''}
              </p>
            </div>

            {/* Likert Scale */}
            <div className="mb-12">
              <LikertScale
                questionId={currentQuestion.id}
                selectedValue={selectedAnswer}
                onChange={handleAnswer}
                language={language}
              />
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={goToPreviousQuestion}
                disabled={!canGoPrevious}
                className={`btn-secondary ${!canGoPrevious ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                ← {t.previousButton}
              </button>

              <div className="text-center">
                <span className="text-sm text-gray-500">
                  {selectedAnswer ? `${t.likertLabels[selectedAnswer - 1]}` : 'Make a selection to continue'}
                </span>
              </div>

              <button
                type="button"
                onClick={goToNextQuestion}
                disabled={!canGoNext}
                className={`btn-primary ${!canGoNext ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {currentQuestionIndex === totalQuestions - 1 ? t.submitButton : `${t.nextButton} →`}
              </button>
            </div>

            {/* Quiz instructions */}
            <div className="mt-12 text-center text-gray-500 text-sm">
              <p>
                <strong>Tip:</strong> There are no right or wrong answers—just your honest perspective.
                You can change your answer anytime before submitting.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  }

  // Render result view
  if (view === 'result') {
    if (!result) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          {/* Bubble background */}
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600">Error: No result found</h2>
            <button onClick={handleRetake} className="btn-primary mt-4">
              {t.retakeButton}
            </button>
          </div>
        </div>
      );
    }

    const philosopher = getPhilosopherData(result.philosopherId, language);

    return (
      <div className={`min-h-screen p-4 md:p-8 transition-colors duration-300 ${isKaMode ? 'bg-pink-50' : 'bg-gray-50'}`}>
        {/* Bubble background */}
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.resultTitle}
            </h1>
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
              {/* Portrait */}
              <div className="flex-shrink-0">
                <motion.img
                  src={philosopher.image}
                  alt={philosopher.name}
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                />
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
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-4xl mx-auto">
            <button
              onClick={handleRetake}
              className="btn-primary flex-1 sm:flex-none"
            >
              ↻ {t.retakeButton}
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

  return null;
}

export default App;
