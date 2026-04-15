// Philosophical Soulmate Quiz Questions
// Each question maps answers (1-5) to philosopher weights
// Answer scale: 1 = Strongly Disagree, 2 = Disagree, 3 = Neutral, 4 = Agree, 5 = Strongly Agree
// Weight arrays: index 0 = answer 1 (Strongly Disagree), index 4 = answer 5 (Strongly Agree)

export const PHILOSOPHER_IDS = {
  ROUSSEAU: 'rousseau',
  HOBBES: 'hobbes',
  KANT: 'kant',
  NIETZSCHE: 'nietzsche',
  SARTRE: 'sartre',
  PLATO: 'plato',
  EMPIRICISM: 'empiricism',
  UTILITARIANISM: 'utilitarianism',
  STOICISM: 'stoicism',
  EPICURUS: 'epicurus',
  MARX: 'marx',
  RAND: 'rand',
  ARISTOTLE: 'aristotle',
  ROMANTICISM: 'romanticism',
  CONFUCIUS: 'confucius', // THE COMMON
  UBERMENSCH: 'ubermensch', // THE MASTER OF LIFE
};

export const questions = [
  // Category 1: Human Nature (Rousseau vs. Hobbes)
  {
    id: 1,
    text: "If there were no laws or grades for a week, most people at my school would still choose to be kind to each other.",
    category: "human_nature",
    weights: {
      [PHILOSOPHER_IDS.ROUSSEAU]: [-2, -1, 0, 1, 2], // Strongly Agree -> +2
      [PHILOSOPHER_IDS.HOBBES]: [2, 1, 0, -1, -2], // Strongly Disagree -> +2
    },
  },
  {
    id: 2,
    text: "Deep down, I think social media makes people worse versions of themselves than they actually are.",
    category: "human_nature",
    weights: {
      [PHILOSOPHER_IDS.ROUSSEAU]: [-2, -1, 0, 1, 2], // Agree = Rousseau (social corruption)
      [PHILOSOPHER_IDS.HOBBES]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 3,
    text: "Without a strong leader or coach, a group project will always end in total chaos.",
    category: "human_nature",
    weights: {
      [PHILOSOPHER_IDS.HOBBES]: [-2, -1, 0, 1, 2], // Agree = Hobbes (Leviathan)
      [PHILOSOPHER_IDS.ROUSSEAU]: [2, 1, 0, -1, -2],
    },
  },

  // Category 2: Ethics & Rules (Kant vs. Utilitarianism)
  {
    id: 4,
    text: "If a rule is 'dumb' or doesn't make sense, it is okay to break it as long as no one gets hurt.",
    category: "ethics_rules",
    weights: {
      [PHILOSOPHER_IDS.UTILITARIANISM]: [-2, -1, 0, 1, 2], // Agree = Utilitarianism
      [PHILOSOPHER_IDS.KANT]: [2, 1, 0, -1, -2], // Disagree = Kant
    },
  },
  {
    id: 5,
    text: "It is never okay to lie, even if telling the truth will hurt a friend's feelings.",
    category: "ethics_rules",
    weights: {
      [PHILOSOPHER_IDS.KANT]: [-2, -1, 0, 1, 2], // Agree = Kant's Categorical Imperative
      [PHILOSOPHER_IDS.UTILITARIANISM]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 6,
    text: "If I could press a button to give everyone in school $100, but it takes $500 from the richest person in town, I would do it.",
    category: "ethics_rules",
    weights: {
      [PHILOSOPHER_IDS.UTILITARIANISM]: [-2, -1, 0, 1, 2], // Agree = Bentham/Mill Utilitarianism
      [PHILOSOPHER_IDS.KANT]: [2, 1, 0, -1, -2],
    },
  },

  // Category 3: Meaning & Purpose (Existentialism vs. Nihilism)
  {
    id: 7,
    text: "The 'Vibe' of my life is something I create myself; there is no 'destiny' already written for me.",
    category: "meaning_purpose",
    weights: {
      [PHILOSOPHER_IDS.SARTRE]: [-2, -1, 0, 1, 2], // Agree = Sartre/Existentialism
      [PHILOSOPHER_IDS.NIETZSCHE]: [-1, -0.5, 0, 0.5, 1],
    },
  },
  {
    id: 8,
    text: "Looking at the vastness of the universe makes me feel peaceful because my small problems don't actually matter.",
    category: "meaning_purpose",
    weights: {
      [PHILOSOPHER_IDS.NIETZSCHE]: [-2, -1, 0, 1, 2], // Agree = Optimistic Nihilism
    },
  },
  {
    id: 9,
    text: "I would rather live a short, exciting life full of passion than a long, boring life that is safe.",
    category: "meaning_purpose",
    weights: {
      [PHILOSOPHER_IDS.NIETZSCHE]: [-2, -1, 0, 1, 2], // Agree = Nietzsche / 'Amor Fati'
      [PHILOSOPHER_IDS.SARTRE]: [-1, -0.5, 0, 0.5, 1],
    },
  },

  // Category 4: Reality & Knowledge (Plato vs. Empiricism)
  {
    id: 10,
    text: "The things we see on our screens (TikTok/IG) are just 'shadows'—they aren't the real world at all.",
    category: "reality_knowledge",
    weights: {
      [PHILOSOPHER_IDS.PLATO]: [-2, -1, 0, 1, 2], // Agree = Plato's Cave
      [PHILOSOPHER_IDS.EMPIRICISM]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 11,
    text: "I only believe things that I can see, touch, or prove with science.",
    category: "reality_knowledge",
    weights: {
      [PHILOSOPHER_IDS.EMPIRICISM]: [-2, -1, 0, 1, 2], // Agree = Locke/Empiricism
      [PHILOSOPHER_IDS.PLATO]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 12,
    text: "Sometimes my dreams feel just as 'real' as my actual life.",
    category: "reality_knowledge",
    weights: {
      [PHILOSOPHER_IDS.PLATO]: [-1, -0.5, 0, 0.5, 1], // Agree = Descartes' Skepticism (closer to Plato)
      [PHILOSOPHER_IDS.EMPIRICISM]: [1, 0.5, 0, -0.5, -1],
    },
  },

  // Category 5: Social Status & The Ego (Nietzsche vs. Stoicism)
  {
    id: 13,
    text: "If I do something impressive and nobody sees it or likes it on social media, it still feels just as rewarding.",
    category: "social_status_ego",
    weights: {
      [PHILOSOPHER_IDS.STOICISM]: [-2, -1, 0, 1, 2], // Agree = Stoicism
      [PHILOSOPHER_IDS.NIETZSCHE]: [2, 1, 0, -1, -2], // Disagree = Nietzschean 'Will to Power'
    },
  },
  {
    id: 14,
    text: "I would rather be respected by a small group of experts than loved by the entire school.",
    category: "social_status_ego",
    weights: {
      [PHILOSOPHER_IDS.NIETZSCHE]: [-2, -1, 0, 1, 2], // Agree = Nietzsche
      [PHILOSOPHER_IDS.STOICISM]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 15,
    text: "Winning isn't everything, but losing feels like a personal failure.",
    category: "social_status_ego",
    weights: {
      [PHILOSOPHER_IDS.NIETZSCHE]: [-2, -1, 0, 1, 2], // Agree = Nietzsche
      [PHILOSOPHER_IDS.STOICISM]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 16,
    text: "I often 'perform' a version of myself that isn't real just to fit the vibe of the room.",
    category: "social_status_ego",
    weights: {
      [PHILOSOPHER_IDS.NIETZSCHE]: [-1, -0.5, 0, 0.5, 1], // Agree = Nietzsche (mask wearing)
      [PHILOSOPHER_IDS.STOICISM]: [1, 0.5, 0, -0.5, -1],
    },
  },

  // Category 6: Wealth & Success (Marx vs. Rand)
  {
    id: 17,
    text: "The smartest and hardest-working students deserve all the rewards, even if it leaves others behind.",
    category: "wealth_success",
    weights: {
      [PHILOSOPHER_IDS.RAND]: [-2, -1, 0, 1, 2], // Agree = Objectivism
      [PHILOSOPHER_IDS.MARX]: [2, 1, 0, -1, -2], // Disagree = Marxism
    },
  },
  {
    id: 18,
    text: "If I found a $20 bill on the floor of the hallway, I would try to find the owner instead of keeping it.",
    category: "wealth_success",
    weights: {
      [PHILOSOPHER_IDS.MARX]: [-1, -0.5, 0, 0.5, 1], // Agree = Marxist collectivism?
      [PHILOSOPHER_IDS.RAND]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 19,
    text: "In a perfect world, everyone would have the exact same amount of money and resources.",
    category: "wealth_success",
    weights: {
      [PHILOSOPHER_IDS.MARX]: [-2, -1, 0, 1, 2], // Agree = Marxism
      [PHILOSOPHER_IDS.RAND]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 20,
    text: "Competition is the only thing that actually motivates people to be their best.",
    category: "wealth_success",
    weights: {
      [PHILOSOPHER_IDS.RAND]: [-2, -1, 0, 1, 2], // Agree = Rand
      [PHILOSOPHER_IDS.MARX]: [2, 1, 0, -1, -2],
    },
  },

  // Category 7: Fate & Control (The Stoics vs. Epicurus)
  {
    id: 21,
    text: "When something bad happens (like a failed test), I get over it quickly because I can't change the past.",
    category: "fate_control",
    weights: {
      [PHILOSOPHER_IDS.STOICISM]: [-2, -1, 0, 1, 2], // Agree = Marcus Aurelius/Stoicism
      [PHILOSOPHER_IDS.EPICURUS]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 22,
    text: "The main goal of my life is just to be as happy and comfortable as possible.",
    category: "fate_control",
    weights: {
      [PHILOSOPHER_IDS.EPICURUS]: [-2, -1, 0, 1, 2], // Agree = Epicureanism
      [PHILOSOPHER_IDS.STOICISM]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 23,
    text: "I believe that everything happens for a reason.",
    category: "fate_control",
    weights: {
      [PHILOSOPHER_IDS.STOICISM]: [-1, -0.5, 0, 0.5, 1], // Agree = Stoicism (providence)
      [PHILOSOPHER_IDS.EPICURUS]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 24,
    text: "If I had the chance to know the exact date I will die, I would want to know.",
    category: "fate_control",
    weights: {
      [PHILOSOPHER_IDS.STOICISM]: [-1, -0.5, 0, 0.5, 1], // Agree = Stoic acceptance
      [PHILOSOPHER_IDS.EPICURUS]: [1, 0.5, 0, -0.5, -1],
    },
  },

  // Category 8: Logic vs. Intuition (Aristotle vs. Romanticism)
  {
    id: 25,
    text: "I trust my 'gut feeling' more than I trust a spreadsheet of data.",
    category: "logic_intuition",
    weights: {
      [PHILOSOPHER_IDS.ROMANTICISM]: [-2, -1, 0, 1, 2], // Agree = Romanticism
      [PHILOSOPHER_IDS.ARISTOTLE]: [2, 1, 0, -1, -2], // Disagree = Aristotle
    },
  },
  {
    id: 26,
    text: "Poetry and art can explain the world better than a science textbook can.",
    category: "logic_intuition",
    weights: {
      [PHILOSOPHER_IDS.ROMANTICISM]: [-2, -1, 0, 1, 2], // Agree = Romanticism
      [PHILOSOPHER_IDS.ARISTOTLE]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 27,
    text: "Most problems in the world could be solved if people just acted more logically.",
    category: "logic_intuition",
    weights: {
      [PHILOSOPHER_IDS.ARISTOTLE]: [-2, -1, 0, 1, 2], // Agree = Aristotle
      [PHILOSOPHER_IDS.ROMANTICISM]: [2, 1, 0, -1, -2],
    },
  },
  {
    id: 28,
    text: "It is better to have loved and lost than never to have loved at all.",
    category: "logic_intuition",
    weights: {
      [PHILOSOPHER_IDS.ROMANTICISM]: [-2, -1, 0, 1, 2], // Agree = Romanticism
      [PHILOSOPHER_IDS.ARISTOTLE]: [1, 0.5, 0, -0.5, -1],
    },
  },

  // Category 9: The "Daily Life" Wildcards
  {
    id: 29,
    text: "If I could live forever as a digital consciousness in a perfect simulation, I would do it.",
    category: "daily_life",
    weights: {
      [PHILOSOPHER_IDS.PLATO]: [-1, -0.5, 0, 0.5, 1], // The Experience Machine (Plato's cave)
      [PHILOSOPHER_IDS.EMPIRICISM]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 30,
    text: "I feel a 'moral debt' to my parents/teachers for everything they've done for me.",
    category: "daily_life",
    weights: {
      [PHILOSOPHER_IDS.CONFUCIUS]: [-2, -1, 0, 1, 2], // Agree = Confucian filial piety
    },
  },
  {
    id: 31,
    text: "I think animals should have the exact same legal rights as humans.",
    category: "daily_life",
    weights: {
      [PHILOSOPHER_IDS.UTILITARIANISM]: [-1, -0.5, 0, 0.5, 1], // Agree = Utilitarian animal rights
      [PHILOSOPHER_IDS.KANT]: [1, 0.5, 0, -0.5, -1],
    },
  },
  {
    id: 32,
    text: "The universe is fundamentally a kind and welcoming place.",
    category: "daily_life",
    weights: {
      [PHILOSOPHER_IDS.ROUSSEAU]: [-1, -0.5, 0, 0.5, 1], // Agree = Rousseau's optimism
      [PHILOSOPHER_IDS.HOBBES]: [1, 0.5, 0, -0.5, -1],
    },
  },
];

// Helper function to get answer weight for a philosopher
export function getWeight(question, philosopherId, answerValue) {
  // answerValue: 1-5
  const weightMap = question.weights[philosopherId];
  if (!weightMap) return 0;
  // weightMap is array of length 5, index 0 corresponds to answer 1
  return weightMap[answerValue - 1] || 0;
}

export default questions;