import { calculateScores, getPrimaryMatch, getQuizResult, isCommonArchetype, isMasterOfLifeArchetype } from './src/utils/scoringLogic.js';
import questions from './src/data/questions.js';

console.log('=== Testing Scoring Logic ===\n');

// Test 1: All neutral answers
console.log('Test 1: All neutral answers');
const allNeutral = {};
questions.forEach(q => { allNeutral[q.id] = 3; });
const scores1 = calculateScores(questions, allNeutral);
const primary1 = getPrimaryMatch(scores1);
const result1 = getQuizResult(questions, allNeutral);
console.log('Primary match:', primary1);
console.log('Result:', result1);
console.log('Is Common?', isCommonArchetype(Object.values(allNeutral)));
console.log('');

// Test 2: Strongly agree with all Rousseau questions
console.log('Test 2: Strongly agree with Rousseau questions');
const rousseauAnswers = {};
questions.forEach(q => {
  rousseauAnswers[q.id] = 3; // default neutral
  if (q.weights.rousseau) {
    // Find answer that gives maximum positive weight for Rousseau
    const weights = q.weights.rousseau;
    const maxWeight = Math.max(...weights);
    const answerIndex = weights.indexOf(maxWeight);
    rousseauAnswers[q.id] = answerIndex + 1; // answer value 1-5
  }
});
const scores2 = calculateScores(questions, rousseauAnswers);
console.log('Rousseau score:', scores2.rousseau);
console.log('Hobbes score:', scores2.hobbes);
const primary2 = getPrimaryMatch(scores2);
console.log('Primary match:', primary2);
console.log('');

// Test 3: Strongly agree with all Hobbes questions
console.log('Test 3: Strongly agree with Hobbes questions');
const hobbesAnswers = {};
questions.forEach(q => {
  hobbesAnswers[q.id] = 3;
  if (q.weights.hobbes) {
    const weights = q.weights.hobbes;
    const maxWeight = Math.max(...weights);
    const answerIndex = weights.indexOf(maxWeight);
    hobbesAnswers[q.id] = answerIndex + 1;
  }
});
const scores3 = calculateScores(questions, hobbesAnswers);
console.log('Hobbes score:', scores3.hobbes);
console.log('Rousseau score:', scores3.rousseau);
const primary3 = getPrimaryMatch(scores3);
console.log('Primary match:', primary3);
console.log('');

// Test 4: Master of Life archetype (all passion questions strongly agree)
console.log('Test 4: Master of Life archetype');
const passionAnswers = {};
questions.forEach(q => { passionAnswers[q.id] = 5; }); // all strongly agree
const isMaster = isMasterOfLifeArchetype(questions, passionAnswers);
console.log('Is Master of Life?', isMaster);
const result4 = getQuizResult(questions, passionAnswers);
console.log('Quiz result:', result4);
console.log('');

// Test 5: Print weight contributions for first question
console.log('Test 5: First question weight breakdown');
const q1 = questions[0];
console.log('Question:', q1.text);
console.log('Weights Rousseau:', q1.weights.rousseau);
console.log('Weights Hobbes:', q1.weights.hobbes);
for (let answer = 1; answer <= 5; answer++) {
  const rWeight = q1.weights.rousseau[answer - 1];
  const hWeight = q1.weights.hobbes[answer - 1];
  console.log(`Answer ${answer}: Rousseau ${rWeight}, Hobbes ${hWeight}`);
}

console.log('\n✅ All tests completed');