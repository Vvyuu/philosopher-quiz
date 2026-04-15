import { PHILOSOPHER_IDS } from '../translations.js';
import { philosophers } from '../data/philosophers.js';

/**
 * Calculate philosopher scores based on user answers
 * @param {Array} questions - All questions
 * @param {Object} answers - Map of questionId -> answerValue (1-5)
 * @returns {Object} Scores keyed by philosopher ID
 */
export function calculateScores(questions, answers) {
  const scores = {};
  // Initialize all philosophers with zero
  Object.values(PHILOSOPHER_IDS).forEach(id => {
    scores[id] = 0;
  });

  // Sum weights for each answered question
  questions.forEach(question => {
    const answer = answers[question.id];
    if (answer === undefined) return;

    Object.keys(question.weights).forEach(philosopherId => {
      const weightArray = question.weights[philosopherId];
      // weightArray index 0 corresponds to answer 1
      const weight = weightArray[answer - 1];
      scores[philosopherId] += weight;
    });
  });

  return scores;
}

/**
 * Determine the primary philosopher match based on scores
 * @param {Object} scores - Philosopher scores
 * @returns {string} Philosopher ID with highest score
 */
export function getPrimaryMatch(scores) {
  let maxScore = -Infinity;
  let matchId = null;

  Object.entries(scores).forEach(([id, score]) => {
    if (score > maxScore) {
      maxScore = score;
      matchId = id;
    }
  });

  return matchId;
}

/**
 * Detect if user qualifies for "THE COMMON" (Confucius) archetype
 * Criteria: Low variance in answers (many neutral responses)
 * @param {Array} answers - Array of answer values (1-5)
 * @returns {boolean}
 */
export function isCommonArchetype(answers) {
  if (answers.length === 0) return false;

  // Count neutral answers (value 3)
  const neutralCount = answers.filter(a => a === 3).length;
  const neutralRatio = neutralCount / answers.length;

  // If more than 60% are neutral, qualify as Common
  return neutralRatio > 0.6;
}

/**
 * Detect if user qualifies for "THE MASTER OF LIFE" (Übermensch) archetype
 * Criteria: Strong agreement on passion/power questions (Nietzsche-related)
 * @param {Array} questions - All questions
 * @param {Object} answers - Answer map
 * @returns {boolean}
 */
export function isMasterOfLifeArchetype(questions, answers) {
  // Define question IDs related to passion/power (Nietzsche, Sartre, etc.)
  const passionQuestionIds = [7, 8, 9, 14, 15, 16]; // Meaning, Social Status ego questions

  let strongAgreementCount = 0;
  passionQuestionIds.forEach(qId => {
    const answer = answers[qId];
    // Strongly Agree (5) or Agree (4)
    if (answer >= 4) strongAgreementCount++;
  });

  // If strong agreement on all passion questions, qualify
  return strongAgreementCount === passionQuestionIds.length;
}

/**
 * Get the final philosopher result considering special archetypes
 * @param {Array} questions - All questions
 * @param {Object} answers - Answer map
 * @returns {Object} { philosopherId, isSpecialArchetype, archetypeName }
 */
export function getQuizResult(questions, answers) {
  const scores = calculateScores(questions, answers);
  const answerValues = Object.values(answers);

  // Check special archetypes first (they override normal scoring)
  if (isMasterOfLifeArchetype(questions, answers)) {
    return {
      philosopherId: PHILOSOPHER_IDS.UBERMENSCH,
      isSpecialArchetype: true,
      archetypeName: 'MASTER_OF_LIFE',
    };
  }

  if (isCommonArchetype(answerValues)) {
    return {
      philosopherId: PHILOSOPHER_IDS.CONFUCIUS,
      isSpecialArchetype: true,
      archetypeName: 'COMMON',
    };
  }

  // Normal scoring
  const primaryMatchId = getPrimaryMatch(scores);
  return {
    philosopherId: primaryMatchId,
    isSpecialArchetype: false,
    archetypeName: null,
  };
}

/**
 * Get top 3 philosophers by score for display
 * @param {Object} scores - Philosopher scores
 * @returns {Array} Array of { id, score, name } sorted descending
 */
export function getTopPhilosophers(scores, limit = 3) {
  const entries = Object.entries(scores)
    .map(([id, score]) => ({
      id,
      score,
      name: philosophers.find(p => p.id === id)?.name || id,
    }))
    .sort((a, b) => b.score - a.score);

  return entries.slice(0, limit);
}

/**
 * Calculate completion percentage
 * @param {Object} answers - Answer map
 * @param {number} totalQuestions - Total number of questions
 * @returns {number} Percentage (0-100)
 */
export function getCompletionPercentage(answers, totalQuestions) {
  const answeredCount = Object.keys(answers).length;
  return Math.round((answeredCount / totalQuestions) * 100);
}

export default {
  calculateScores,
  getPrimaryMatch,
  isCommonArchetype,
  isMasterOfLifeArchetype,
  getQuizResult,
  getTopPhilosophers,
  getCompletionPercentage,
};