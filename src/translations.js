// Translations for Bilingual Philosophical Matcher
// Supports English (en), Chinese (zh), and Ka (卡语) modes

import { PHILOSOPHER_IDS } from './data/questions.js';

// Kaomoji for Ka mode
export const KAOMOJI = ['(๑•̀ㅂ•́)و✧', '(*^▽^*)', '(◕‿◕✿)', ' (｡♥‿♥｡)', 'ᕦ(ò_óˇ)ᕤ'];

// Re-export philosopher IDs
export { PHILOSOPHER_IDS };

export const translations = {
  en: {
    languageName: "English",
    likertLabels: [
      "Strongly Disagree",
      "Disagree",
      "Neutral",
      "Agree",
      "Strongly Agree"
    ],
    landingTitle: "Philosophical Soulmate Quiz",
    landingDescription: "Discover which philosopher matches your worldview. Answer 32 questions and find your philosophical twin.",
    startButton: "Start Quiz",
    nextButton: "Next",
    previousButton: "Previous",
    submitButton: "See My Result",
    loadingText: "Analyzing your worldview...",
    resultTitle: "Your Philosophical Soulmate is",
    retakeButton: "Retake Quiz",
    questions: [
      {
        id: 1,
        text: "If there were no laws or grades for a week, most people at my school would still choose to be kind to each other.",
        category: "human_nature",
        weights: {
          rousseau: [
            -2,
            -1,
            0,
            1,
            2
          ],
          hobbes: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 2,
        text: "Deep down, I think social media makes people worse versions of themselves than they actually are.",
        category: "human_nature",
        weights: {
          rousseau: [
            -2,
            -1,
            0,
            1,
            2
          ],
          hobbes: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 3,
        text: "Without a strong leader or coach, a group project will always end in total chaos.",
        category: "human_nature",
        weights: {
          hobbes: [
            -2,
            -1,
            0,
            1,
            2
          ],
          rousseau: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 4,
        text: "If a rule is 'dumb' or doesn't make sense, it is okay to break it as long as no one gets hurt.",
        category: "ethics_rules",
        weights: {
          utilitarianism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          kant: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 5,
        text: "It is never okay to lie, even if telling the truth will hurt a friend's feelings.",
        category: "ethics_rules",
        weights: {
          kant: [
            -2,
            -1,
            0,
            1,
            2
          ],
          utilitarianism: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 6,
        text: "If I could press a button to give everyone in school $100, but it takes $500 from the richest person in town, I would do it.",
        category: "ethics_rules",
        weights: {
          utilitarianism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          kant: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 7,
        text: "The 'Vibe' of my life is something I create myself; there is no 'destiny' already written for me.",
        category: "meaning_purpose",
        weights: {
          sartre: [
            -2,
            -1,
            0,
            1,
            2
          ],
          nietzsche: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ]
        }
      },
      {
        id: 8,
        text: "Looking at the vastness of the universe makes me feel peaceful because my small problems don't actually matter.",
        category: "meaning_purpose",
        weights: {
          nietzsche: [
            -2,
            -1,
            0,
            1,
            2
          ]
        }
      },
      {
        id: 9,
        text: "I would rather live a short, exciting life full of passion than a long, boring life that is safe.",
        category: "meaning_purpose",
        weights: {
          nietzsche: [
            -2,
            -1,
            0,
            1,
            2
          ],
          sartre: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ]
        }
      },
      {
        id: 10,
        text: "The things we see on our screens (TikTok/IG) are just 'shadows'—they aren't the real world at all.",
        category: "reality_knowledge",
        weights: {
          plato: [
            -2,
            -1,
            0,
            1,
            2
          ],
          empiricism: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 11,
        text: "I only believe things that I can see, touch, or prove with science.",
        category: "reality_knowledge",
        weights: {
          empiricism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          plato: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 12,
        text: "Sometimes my dreams feel just as 'real' as my actual life.",
        category: "reality_knowledge",
        weights: {
          plato: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          empiricism: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 13,
        text: "If I do something impressive and nobody sees it or likes it on social media, it still feels just as rewarding.",
        category: "social_status_ego",
        weights: {
          stoicism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          nietzsche: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 14,
        text: "I would rather be respected by a small group of experts than loved by the entire school.",
        category: "social_status_ego",
        weights: {
          nietzsche: [
            -2,
            -1,
            0,
            1,
            2
          ],
          stoicism: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 15,
        text: "Winning isn't everything, but losing feels like a personal failure.",
        category: "social_status_ego",
        weights: {
          nietzsche: [
            -2,
            -1,
            0,
            1,
            2
          ],
          stoicism: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 16,
        text: "I often 'perform' a version of myself that isn't real just to fit the vibe of the room.",
        category: "social_status_ego",
        weights: {
          nietzsche: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          stoicism: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 17,
        text: "The smartest and hardest-working students deserve all the rewards, even if it leaves others behind.",
        category: "wealth_success",
        weights: {
          rand: [
            -2,
            -1,
            0,
            1,
            2
          ],
          marx: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 18,
        text: "If I found a $20 bill on the floor of the hallway, I would try to find the owner instead of keeping it.",
        category: "wealth_success",
        weights: {
          marx: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          rand: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 19,
        text: "In a perfect world, everyone would have the exact same amount of money and resources.",
        category: "wealth_success",
        weights: {
          marx: [
            -2,
            -1,
            0,
            1,
            2
          ],
          rand: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 20,
        text: "Competition is the only thing that actually motivates people to be their best.",
        category: "wealth_success",
        weights: {
          rand: [
            -2,
            -1,
            0,
            1,
            2
          ],
          marx: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 21,
        text: "When something bad happens (like a failed test), I get over it quickly because I can't change the past.",
        category: "fate_control",
        weights: {
          stoicism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          epicurus: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 22,
        text: "The main goal of my life is just to be as happy and comfortable as possible.",
        category: "fate_control",
        weights: {
          epicurus: [
            -2,
            -1,
            0,
            1,
            2
          ],
          stoicism: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 23,
        text: "I believe that everything happens for a reason.",
        category: "fate_control",
        weights: {
          stoicism: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          epicurus: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 24,
        text: "If I had the chance to know the exact date I will die, I would want to know.",
        category: "fate_control",
        weights: {
          stoicism: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          epicurus: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 25,
        text: "I trust my 'gut feeling' more than I trust a spreadsheet of data.",
        category: "logic_intuition",
        weights: {
          romanticism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          aristotle: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 26,
        text: "Poetry and art can explain the world better than a science textbook can.",
        category: "logic_intuition",
        weights: {
          romanticism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          aristotle: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 27,
        text: "Most problems in the world could be solved if people just acted more logically.",
        category: "logic_intuition",
        weights: {
          aristotle: [
            -2,
            -1,
            0,
            1,
            2
          ],
          romanticism: [
            2,
            1,
            0,
            -1,
            -2
          ]
        }
      },
      {
        id: 28,
        text: "It is better to have loved and lost than never to have loved at all.",
        category: "logic_intuition",
        weights: {
          romanticism: [
            -2,
            -1,
            0,
            1,
            2
          ],
          aristotle: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 29,
        text: "If I could live forever as a digital consciousness in a perfect simulation, I would do it.",
        category: "daily_life",
        weights: {
          plato: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          empiricism: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 30,
        text: "I feel a 'moral debt' to my parents/teachers for everything they've done for me.",
        category: "daily_life",
        weights: {
          confucius: [
            -2,
            -1,
            0,
            1,
            2
          ]
        }
      },
      {
        id: 31,
        text: "I think animals should have the exact same legal rights as humans.",
        category: "daily_life",
        weights: {
          utilitarianism: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          kant: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      },
      {
        id: 32,
        text: "The universe is fundamentally a kind and welcoming place.",
        category: "daily_life",
        weights: {
          rousseau: [
            -1,
            -0.5,
            0,
            0.5,
            1
          ],
          hobbes: [
            1,
            0.5,
            0,
            -0.5,
            -1
          ]
        }
      }
    ],
    philosophers: {
      rousseau: {
        name: "Jean-Jacques Rousseau",
        nickname: "THE NOBLE IDEALIST",
        threeWordSummary: "Natural · Compassionate · Optimistic",
        description: "You believe people are born good and corrupted by society. Your ideal world is one where humans live in harmony with nature, free from the artificial constraints of modern life. Like Rousseau, you see the inherent nobility in human nature and trust that, left to their own devices, people would choose kindness over cruelty.",
        image: "https://images.unsplash.com/photo-1582131503261-fca1d1c058d3?q=80&w=400"
      },
      hobbes: {
        name: "Thomas Hobbes",
        nickname: "THE REALIST SECURITY-GUARD",
        threeWordSummary: "Pragmatic · Orderly · Cautious",
        description: "You understand that without structure and authority, chaos reigns. Like Hobbes, you believe people need rules, leaders, and social contracts to prevent a 'war of all against all.' Your pragmatic outlook values security and stability above idealistic notions of human goodness.",
        image: "https://images.unsplash.com/photo-1551029102-33754161b471?q=80&w=400"
      },
      kant: {
        name: "Immanuel Kant",
        nickname: "THE PRINCIPLED ARCHITECT",
        threeWordSummary: "Dutiful · Rational · Consistent",
        description: "You live by principles, not consequences. For you, morality isn't about what feels right or produces the best outcome—it's about doing what's right because it's right. Like Kant, you believe in universal rules (the Categorical Imperative) and that honesty, integrity, and duty matter above all else.",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400"
      },
      nietzsche: {
        name: "Friedrich Nietzsche",
        nickname: "THE CHAOTIC CREATIVE",
        threeWordSummary: "Passionate · Rebellious · Individualistic",
        description: "You don't follow the herd—you create your own path. Like Nietzsche, you reject traditional morality and embrace life's chaos as an opportunity for creativity and self-overcoming. You believe in the 'will to power' and that meaning isn't found but made through passion and personal struggle.",
        image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=400"
      },
      sartre: {
        name: "Jean-Paul Sartre",
        nickname: "THE FREEDOM SEEKER",
        threeWordSummary: "Authentic · Independent · Existential",
        description: "You believe we are condemned to be free. Like Sartre, you see life as a blank canvas where meaning is created through our choices, not inherited from tradition or destiny. You embrace the anxiety of freedom and reject any attempt to define you by roles, labels, or expectations.",
        image: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?q=80&w=400"
      },
      plato: {
        name: "Plato",
        nickname: "THE IDEALIST THINKER",
        threeWordSummary: "Abstract · Philosophical · Truth-Seeking",
        description: "You see beyond the shadows on the cave wall. Like Plato, you believe that the physical world is an imperfect reflection of ideal Forms. You value reason, truth, and intellectual pursuit over sensory experience, and you're always searching for deeper meaning behind appearances.",
        image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=400"
      },
      empiricism: {
        name: "John Locke & Empiricists",
        nickname: "THE EVIDENCE-BASED REALIST",
        threeWordSummary: "Observant · Practical · Skeptical",
        description: "You trust what you can see, touch, and prove. Like Locke and the empiricists, you believe knowledge comes from sensory experience, not innate ideas. You're skeptical of grand theories without evidence and prefer practical, observable solutions to abstract philosophizing.",
        image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?q=80&w=400"
      },
      utilitarianism: {
        name: "Jeremy Bentham & John Stuart Mill",
        nickname: "THE GREATEST GOOD CALCULATOR",
        threeWordSummary: "Practical · Compassionate · Consequentialist",
        description: "You believe the right action is the one that produces the greatest happiness for the greatest number. Like the utilitarians, you're willing to bend rules if it leads to better outcomes. You're practical, compassionate, and always weighing the consequences of your choices.",
        image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=400"
      },
      stoicism: {
        name: "Marcus Aurelius & Stoics",
        nickname: "THE UNFLAPPABLE OBSERVER",
        threeWordSummary: "Calm · Resilient · Rational",
        description: "You focus on what you can control and accept what you can't. Like the Stoics, you maintain inner peace amidst external chaos by practicing virtue, reason, and emotional discipline. You see obstacles as opportunities and believe that happiness comes from within, not from circumstances.",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=400"
      },
      epicurus: {
        name: "Epicurus",
        nickname: "THE PLEASURE SEEKER",
        threeWordSummary: "Hedonistic · Moderate · Tranquil",
        description: "You believe the goal of life is happiness—specifically, the absence of pain and fear. Like Epicurus, you seek simple pleasures, friendship, and peace of mind over wealth, fame, or power. Your hedonism is moderate and thoughtful, aimed at long-term tranquility, not short-term indulgence.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=400"
      },
      marx: {
        name: "Karl Marx",
        nickname: "THE COLLECTIVE REVOLUTIONARY",
        threeWordSummary: "Equitable · Critical · Systemic",
        description: "You see inequality and injustice as products of systemic structures, not individual failings. Like Marx, you believe in collective action, economic fairness, and the redistribution of resources. You're critical of power imbalances and imagine a world where everyone's needs are met.",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400"
      },
      rand: {
        name: "Ayn Rand",
        nickname: "THE INDIVIDUALIST ACHIEVER",
        threeWordSummary: "Ambitious · Self-Reliant · Rational",
        description: "You believe in the virtue of selfishness—that pursuing your own rational self-interest is moral and benefits society. Like Rand, you value individualism, achievement, and laissez-faire capitalism. You see competition as a driving force for excellence and reject altruism that sacrifices the capable for the incapable.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400"
      },
      aristotle: {
        name: "Aristotle",
        nickname: "THE LOGICAL PRACTITIONER",
        threeWordSummary: "Rational · Balanced · Empirical",
        description: "You believe in the Golden Mean—virtue lies between extremes. Like Aristotle, you use logic, observation, and practical wisdom to navigate life. You're neither a dreamy idealist nor a cynical realist; you seek balance, purpose, and fulfillment through reason and habit.",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400"
      },
      romanticism: {
        name: "Romantic Philosophers",
        nickname: "THE EMOTIONAL VISIONARY",
        threeWordSummary: "Intuitive · Artistic · Passionate",
        description: "You trust emotion, intuition, and imagination over cold logic. Like the Romantics, you see beauty, passion, and individual expression as paths to truth. You believe poetry, art, and nature reveal deeper realities than science alone, and you embrace the sublime, the mysterious, and the heartfelt.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400"
      },
      confucius: {
        name: "Confucius (The Common)",
        nickname: "THE COMMON",
        threeWordSummary: "Balanced · Harmonious · Traditional",
        description: "You aren't a radical rebel or a strict monk. You are the glue holding society together. Like Confucius, you value family, tradition, and just getting through the day without making a scene. You believe in harmony, respect for elders, and the importance of social roles. You're the steady, reliable center that keeps everything running smoothly.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400"
      },
      ubermensch: {
        name: "Nietzsche's Übermensch",
        nickname: "THE MASTER OF LIFE",
        threeWordSummary: "Transcendent · Creative · Unbound",
        description: "You don't follow the path; you are the path. You've transcended the 'sheep' mentality. You are a Master of Life, a modern-day Nietzschean creator who writes their own rules for the game. You embrace chaos as raw material, reject external validation, and see yourself as the artist of your own existence. You are the Übermensch—the one who creates values rather than obeying them.",
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=400"
      }
    }
  },
  zh: {
    languageName: "中文",
    likertLabels: [
      "非常不同意",
      "不同意",
      "中立",
      "同意",
      "非常同意"
    ],
    landingTitle: "哲学灵魂伴侣测试",
    landingDescription: "发现哪位哲学家与你的世界观匹配。回答32个问题，找到你的哲学双胞胎。",
    startButton: "开始测试",
    nextButton: "下一个",
    previousButton: "上一个",
    submitButton: "查看结果",
    loadingText: "分析你的世界观...",
    resultTitle: "你的哲学灵魂伴侣是",
    retakeButton: "重新测试",
    questions: [
      {
        id: 1,
        text: "如果没有法律或成绩约束一周，我们学校的大多数人仍然会选择彼此友善相待。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 2,
        text: "我内心深处认为社交媒体让人变成了比实际更糟糕的版本。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 3,
        text: "没有一个强有力的领导者或教练，小组项目总会以彻底混乱告终。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 4,
        text: "如果一个规则'愚蠢'或没有意义，只要没有人受伤，违反它也没关系。",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 6,
        text: "如果我能按一个按钮给学校每个人100美元，但这会从镇上最富有的人那里拿走500美元，我会这样做。",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 5,
        text: "即使说实话会伤害朋友的感受，也绝对不应该说谎。",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 7,
        text: "我生活的'氛围'是我自己创造的；没有已经为我写好的'命运'。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 8,
        text: "看着浩瀚的宇宙让我感到平静，因为我微小的问题其实并不重要。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 9,
        text: "我宁愿过短暂但充满激情的激动人生，也不愿过漫长但安全的无聊生活。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 10,
        text: "我们在屏幕上看到的东西（抖音/Instagram）只是'影子'——它们根本不是真实世界。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 11,
        text: "我只相信我能看到、触摸或用科学证明的事物。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 12,
        text: "有时我的梦境感觉和现实生活一样'真实'。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 13,
        text: "如果我做了令人印象深刻的事但没人看到或在社交媒体上点赞，我仍然觉得同样有成就感。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 14,
        text: "我宁愿被一小群专家尊重，也不愿被整个学校喜爱。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 15,
        text: "赢不是一切，但输掉感觉像是个人失败。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 16,
        text: "我经常'表演'一个不真实的自己来适应房间的氛围。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 17,
        text: "最聪明和最努力的学生应得到所有奖励，即使这会让其他人落后。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 18,
        text: "如果我在走廊地上发现一张20美元的钞票，我会尝试找到失主而不是自己留着。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 19,
        text: "在一个完美的世界里，每个人都拥有完全相同的金钱和资源。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 20,
        text: "竞争是唯一真正激励人们做到最好的东西。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 21,
        text: "当不好的事情发生时（比如考试失败），我能很快释怀，因为我无法改变过去。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 22,
        text: "我人生的主要目标就是尽可能快乐和舒适。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 23,
        text: "我相信凡事皆有因。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 24,
        text: "如果我有机会知道自己确切的死亡日期，我会想知道。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 25,
        text: "我信任自己的'直觉'胜过信任数据表。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 26,
        text: "诗歌和艺术比科学教科书更能解释世界。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 27,
        text: "世界上大多数问题只要人们更理性地行动就能解决。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 28,
        text: "爱过而后失去，也好过从未爱过。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 29,
        text: "如果能作为数字意识在完美模拟中永生，我会这样做。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 30,
        text: "我对父母/老师为我所做的一切感到'道德债务'。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 31,
        text: "我认为动物应该拥有与人类完全相同的法律权利。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 32,
        text: "宇宙本质上是友善而欢迎我们的地方。",
        category: "daily_life",
        weights: {}
      }
    ],
    philosophers: {
      rousseau: {
        name: "让-雅克·卢梭",
        nickname: "高尚的理想主义者",
        threeWordSummary: "自然 · 同情 · 乐观",
        description: "你相信人性本善，是被社会腐蚀的。你理想的世界是人类与自然和谐共处，不受现代生活人为约束的世界。像卢梭一样，你看到人性中固有的高贵，并相信如果任其自由发展，人们会选择善良而非残忍。",
        image: "https://images.unsplash.com/photo-1582131503261-fca1d1c058d3?q=80&w=400"
      },
      hobbes: {
        name: "托马斯·霍布斯",
        nickname: "现实的保安",
        threeWordSummary: "务实 · 有序 · 谨慎",
        description: "你明白没有结构和权威，混乱就会统治一切。像霍布斯一样，你认为人们需要规则、领导者和社会契约来防止'所有人对所有人的战争'。你务实的观点将安全和稳定置于理想主义的人性善观念之上。",
        image: "https://images.unsplash.com/photo-1551029102-33754161b471?q=80&w=400"
      },
      kant: {
        name: "伊曼努尔·康德",
        nickname: "有原则的建筑师",
        threeWordSummary: "尽责 · 理性 · 一致",
        description: "你按原则生活，而非结果。对你来说，道德不是关于感觉正确或产生最佳结果——而是因为正确而做正确的事。像康德一样，你相信普遍规则（绝对命令），并且诚实、正直和责任高于一切。",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400"
      },
      nietzsche: {
        name: "弗里德里希·尼采",
        nickname: "混沌的创造者",
        threeWordSummary: "激情 · 叛逆 · 个人主义",
        description: "你不跟随羊群——你开创自己的道路。像尼采一样，你拒绝传统道德，拥抱生活的混沌作为创造和自我超越的机会。你相信'权力意志'，意义不是被发现的，而是通过激情和个人挣扎创造的。",
        image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=400"
      },
      sartre: {
        name: "让-保罗·萨特",
        nickname: "自由追求者",
        threeWordSummary: "真实 · 独立 · 存在主义",
        description: "你相信我们注定自由。像萨特一样，你将生命视为一张空白画布，意义通过选择创造，而非继承自传统或命运。你拥抱自由的焦虑，拒绝任何用角色、标签或期望定义你的企图。",
        image: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?q=80&w=400"
      },
      plato: {
        name: "柏拉图",
        nickname: "理想主义思想家",
        threeWordSummary: "抽象 · 哲学 · 求真",
        description: "你看到了洞穴墙壁上的影子之外。像柏拉图一样，你认为物质世界是理想形式的不完美反映。你重视理性、真理和智力追求胜过感官体验，总是寻找表象背后的深层意义。",
        image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=400"
      },
      empiricism: {
        name: "约翰·洛克与经验主义者",
        nickname: "基于证据的现实主义者",
        threeWordSummary: "观察 · 实际 · 怀疑",
        description: "你信任你能看到、触摸和证明的东西。像洛克和经验主义者一样，你认为知识来自感官经验，而非先天观念。你对没有证据的宏大理论持怀疑态度，更喜欢实际、可观察的解决方案而非抽象哲学化。",
        image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?q=80&w=400"
      },
      utilitarianism: {
        name: "杰里米·边沁与约翰·斯图尔特·密尔",
        nickname: "最大幸福计算者",
        threeWordSummary: "实际 · 同情 · 结果主义",
        description: "你认为正确的行动是为最大多数人带来最大幸福的行动。像功利主义者一样，如果规则导致更好的结果，你愿意打破规则。你实际、富有同情心，总是权衡选择的后果。",
        image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=400"
      },
      stoicism: {
        name: "马可·奥勒留与斯多葛学派",
        nickname: "镇定自若的观察者",
        threeWordSummary: "冷静 · 坚韧 · 理性",
        description: "你专注于你能控制的，接受你不能控制的。像斯多葛学派一样，你通过实践美德、理性和情感纪律在外部混乱中保持内心平静。你将障碍视为机遇，相信幸福来自内心而非环境。",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=400"
      },
      epicurus: {
        name: "伊壁鸠鲁",
        nickname: "快乐追求者",
        threeWordSummary: "享乐主义 · 适度 · 宁静",
        description: "你认为生活的目标是幸福——特别是没有痛苦和恐惧。像伊壁鸠鲁一样，你寻求简单的快乐、友谊和心灵的宁静，而非财富、名誉或权力。你的享乐主义是适度而深思熟虑的，旨在长期的宁静而非短期的放纵。",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=400"
      },
      marx: {
        name: "卡尔·马克思",
        nickname: "集体革命者",
        threeWordSummary: "公平 · 批判 · 系统",
        description: "你将不平等和不公正视为系统结构的产物，而非个人失败。像马克思一样，你相信集体行动、经济公平和资源再分配。你批判权力不平衡，并想象一个每个人的需求都得到满足的世界。",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400"
      },
      rand: {
        name: "安·兰德",
        nickname: "个人主义成就者",
        threeWordSummary: "雄心 · 自力更生 · 理性",
        description: "你相信自私的美德——追求自己的理性自我利益是道德的，并有益于社会。像兰德一样，你重视个人主义、成就和自由放任的资本主义。你将竞争视为卓越的驱动力，拒绝牺牲强者为弱者的利他主义。",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400"
      },
      aristotle: {
        name: "亚里士多德",
        nickname: "逻辑实践者",
        threeWordSummary: "理性 · 平衡 · 经验",
        description: "你相信黄金中庸——美德介于极端之间。像亚里士多德一样，你运用逻辑、观察和实践智慧驾驭生活。你既不是梦幻的理想主义者，也不是愤世嫉俗的现实主义者；你通过理性和习惯寻求平衡、目标和满足。",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400"
      },
      romanticism: {
        name: "浪漫主义哲学家",
        nickname: "情感梦想家",
        threeWordSummary: "直觉 · 艺术 · 激情",
        description: "你信任情感、直觉和想象力胜过冷酷的逻辑。像浪漫主义者一样，你将美、激情和个人表达视为通往真理的道路。你认为诗歌、艺术和自然比科学更能揭示深层现实，你拥抱崇高、神秘和 heartfelt。",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400"
      },
      confucius: {
        name: "孔子（平凡者）",
        nickname: "平凡者",
        threeWordSummary: "平衡 · 和谐 · 传统",
        description: "你不是激进的叛逆者或严格的僧侣。你是将社会凝聚在一起的粘合剂。像孔子一样，你重视家庭、传统，以及只是度过一天而不惹事生非。你相信和谐、尊重长辈和社会角色的重要性。你是稳定可靠的中心，让一切顺利运行。",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400"
      },
      ubermensch: {
        name: "尼采的超人",
        nickname: "生活大师",
        threeWordSummary: "超越 · 创造 · 无拘",
        description: "你不跟随道路；你就是道路。你已经超越了'羊群'心态。你是一位生活大师，一位现代尼采式创造者，为自己制定游戏规则。你将混沌视为原材料，拒绝外部认可，并将自己视为自己存在的艺术家。你就是超人——创造价值而非服从价值的人。",
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=400"
      }
    }
  },
  ka: {
    languageName: "卡语 ✨",
    likertLabels: [
      "一点也不对",
      "不太对",
      "嗯...",
      "对的",
      "超级对！"
    ],
    landingTitle: "哲学灵魂小伙伴测试",
    landingDescription: "找到和你想法一样的哲学家小伙伴！回答32个可爱问题，找到你的哲学双胞胎哦~",
    startButton: "开始玩！",
    nextButton: "下一页",
    previousButton: "上一页",
    submitButton: "看看结果",
    loadingText: "正在分析你的小心思...",
    resultTitle: "你的哲学灵魂小伙伴是",
    retakeButton: "再玩一次",
    questions: [
      {
        id: 1,
        text: "如果有一周没有规则也没有成绩，学校里的大多数小朋友还是会选择互相分享玩具和说'请'、'谢谢'。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 2,
        text: "我觉得手机和电脑有时候会让小朋友变得不那么乖，比他们本来要调皮一点点。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 3,
        text: "如果没有一个很厉害的老师或者队长，小朋友们一起搭积木的时候肯定会乱成一团，最后谁都搭不好。",
        category: "human_nature",
        weights: {}
      },
      {
        id: 4,
        text: "如果一个规则'傻傻的'或者没道理，只要不会让任何人哭哭，不遵守也没关系。",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 5,
        text: "永远永远都不可以说谎，就算说实话会让好朋友有点难过也不行。",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 6,
        text: "如果我有一个神奇按钮，按一下就能给学校每个小朋友100颗糖，但是会从镇上最有钱的大人那里拿走500颗糖，我也会按的！",
        category: "ethics_rules",
        weights: {}
      },
      {
        id: 7,
        text: "我生活的'小世界'是我自己画出来的；没有谁已经帮我写好了'故事书'。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 8,
        text: "看着天空和星星让我觉得好安心，因为我那点小烦恼（比如找不到喜欢的玩具）在宇宙里一点都不重要啦。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 9,
        text: "我宁愿像烟花一样短暂但超级漂亮和开心，也不愿意像一块石头一样长久但无聊。",
        category: "meaning_purpose",
        weights: {}
      },
      {
        id: 10,
        text: "我们在手机和电视上看到的东西就像'影子游戏'——它们不是真的世界哦。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 11,
        text: "我只相信我能看到、摸到，或者科学家叔叔阿姨能证明的东西。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 12,
        text: "有时候我做的梦感觉和白天玩的时候一样'真实'呢。",
        category: "reality_knowledge",
        weights: {}
      },
      {
        id: 13,
        text: "如果我画了一幅超级漂亮的画，但是没有人看到或者给我点赞，我还是会觉得好开心好骄傲！",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 14,
        text: "我宁愿被几个很厉害的小朋友佩服，也不愿意被全校小朋友都喜欢。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 15,
        text: "赢不是最重要的，但是输掉游戏的时候我还是会觉得自己没做好。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 16,
        text: "我经常假装自己是另一个小朋友，这样就能和大家玩到一起了。",
        category: "social_status_ego",
        weights: {}
      },
      {
        id: 17,
        text: "最聪明和最努力的小朋友应该得到所有的小红花和奖品，就算其他小朋友没有也没关系。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 18,
        text: "如果我在走廊地上捡到一颗漂亮的彩色弹珠，我会努力找到是谁丢的，而不是自己留着。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 19,
        text: "在一个完美的世界里，每个小朋友都会有一样多的糖果和玩具。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 20,
        text: "只有比赛和竞争才能真正让小朋友们做到最棒。",
        category: "wealth_success",
        weights: {}
      },
      {
        id: 21,
        text: "当不好的事情发生时（比如不小心把冰淇淋掉地上了），我很快就没事了，因为已经发生的事情改不了呀。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 22,
        text: "我生活的主要目标就是尽可能开心和舒服。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 23,
        text: "我相信所有事情发生都是有原因的。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 24,
        text: "如果我有机会知道自己什么时候会变成小星星，我会想知道的。",
        category: "fate_control",
        weights: {}
      },
      {
        id: 25,
        text: "我信任我的'小肚肚感觉'胜过信任一张写满数字的纸。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 26,
        text: "儿歌和画画比科学书更能解释世界呢。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 27,
        text: "世界上大多数问题只要小朋友们更讲道理就能解决。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 28,
        text: "有过好朋友然后又分开，也比从来没有好朋友要好。",
        category: "logic_intuition",
        weights: {}
      },
      {
        id: 29,
        text: "如果我能永远活在一个完美的电脑游戏世界里，我会这样做的。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 30,
        text: "我觉得对爸爸妈妈和老师为我做的一切都欠着'爱心债'。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 31,
        text: "我觉得小猫咪和小狗狗应该拥有和小朋友完全一样的权利。",
        category: "daily_life",
        weights: {}
      },
      {
        id: 32,
        text: "宇宙本质上是一个友好又欢迎我们的地方。",
        category: "daily_life",
        weights: {}
      }
    ],
    philosophers: {
      rousseau: {
        name: "让-雅克·卢梭",
        nickname: "善良的理想家小朋友 🌿✨",
        threeWordSummary: "天真 · 有爱心 · 乐观",
        description: "你相信小朋友生下来都是好的，是被大人世界变复杂的。你梦想的世界是小朋友们和自然一起玩耍，没有那么多'不准这样、不准那样'的规则。像卢梭一样，你看到每个小朋友心里都有善良的小种子，你觉得如果让大家自由选择，大家都会分享玩具而不是抢玩具。",
        image: "https://images.unsplash.com/photo-1582131503261-fca1d1c058d3?q=80&w=400"
      },
      hobbes: {
        name: "托马斯·霍布斯",
        nickname: "认真的保安叔叔 🔒🛡️",
        threeWordSummary: "实际 · 守秩序 · 小心",
        description: "你知道如果没有规则和老师，幼儿园就会乱成一锅粥。像霍布斯一样，你觉得小朋友们需要规则、队长和'拉钩约定'，不然大家就会互相抢玩具打起来。你实际的想法觉得安全和整齐比'大家天生都乖'这种梦想更重要。",
        image: "https://images.unsplash.com/photo-1551029102-33754161b471?q=80&w=400"
      },
      kant: {
        name: "伊曼努尔·康德",
        nickname: "讲原则的小建筑师 📏⚖️",
        threeWordSummary: "守规矩 · 讲道理 · 一致",
        description: "你按'对就是对'的原则生活，不管结果怎样。对你来说，乖不乖不是看会不会让朋友开心，而是看事情本身对不对。像康德一样，你相信'超级重要规则'，觉得诚实、说话算数和完成任务比什么都重要。",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400"
      },
      nietzsche: {
        name: "弗里德里希·尼采",
        nickname: "爱创造的小捣蛋 🌪️🎨",
        threeWordSummary: "有热情 · 不听话 · 做自己",
        description: "你不跟着其他小朋友排队走——你自己开路！像尼采一样，你不喜欢'大家都这样'的规则，你喜欢把乱糟糟变成好玩的东西。你相信'我想变得厉害'的力量，觉得生活的意义不是找出来的，而是用热情和努力创造出来的。",
        image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=400"
      },
      sartre: {
        name: "让-保罗·萨特",
        nickname: "自由小探险家 🕊️🗽",
        threeWordSummary: "真实 · 独立 · 存在",
        description: "你相信我们生来就是自由的小鸟。像萨特一样，你觉得生活就像一张白纸，故事是自己画出来的，不是别人写好的。你拥抱自由的小紧张，不喜欢别人给你贴标签或者告诉你应该扮演什么角色。",
        image: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?q=80&w=400"
      },
      plato: {
        name: "柏拉图",
        nickname: "爱幻想的小思想家 🔮🕳️",
        threeWordSummary: "抽象 · 爱思考 · 求真",
        description: "你看到影子游戏背后的真实世界。像柏拉图一样，你觉得我们看到的玩具和糖果只是'完美玩具'的影子。你喜欢用聪明的小脑袋思考大问题，总是寻找表面下的秘密。",
        image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=400"
      },
      empiricism: {
        name: "约翰·洛克和经验主义者",
        nickname: "相信眼睛的小侦探 🔍👁️",
        threeWordSummary: "观察 · 实际 · 怀疑",
        description: "你只相信你能看到、摸到、尝到的东西。像洛克叔叔一样，你觉得知识是从眼睛、耳朵和小手里来的，不是天生就有的。你对'可能吧'的故事持怀疑态度，更喜欢实际能证明的东西。",
        image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?q=80&w=400"
      },
      utilitarianism: {
        name: "边沁和密尔",
        nickname: "最大快乐小计算器 📊❤️",
        threeWordSummary: "实际 · 有爱心 · 看结果",
        description: "你觉得对的事情就是让最多小朋友开心的事情。像边沁和密尔一样，如果打破一个规则能让大家都笑得更开心，你会愿意试试。你实际又有爱心，总是想结果会怎样。",
        image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=400"
      },
      stoicism: {
        name: "马可·奥勒留和斯多葛",
        nickname: "淡定的小观察员 🧘⚖️",
        threeWordSummary: "冷静 · 坚强 · 讲道理",
        description: "你专注于你能控制的事情（比如自己的小情绪），接受你不能控制的事情（比如天气）。像斯多葛一样，你在乱糟糟中保持内心平静，把困难当成好玩的小挑战。你觉得快乐来自心里，不是外面。",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=400"
      },
      epicurus: {
        name: "伊壁鸠鲁",
        nickname: "快乐小追求者 🍰😊",
        threeWordSummary: "喜欢开心 · 适度 · 宁静",
        description: "你觉得生活的目标就是开心——特别是没有疼疼和害怕。像伊壁鸠鲁一样，你喜欢简单的快乐（比如好朋友、好吃的零食、安静的午后），不喜欢太多玩具和名气。你的开心是温和的，想要长久的平静。",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=400"
      },
      marx: {
        name: "卡尔·马克思",
        nickname: "集体小革命家 ⚒️🤝",
        threeWordSummary: "公平 · 爱批评 · 系统",
        description: "你觉得不平等和不公平是'游戏规则'的问题，不是小朋友的问题。像马克思一样，你相信大家一起行动、公平分享糖果和玩具。你批评权力不平衡，想象一个每个小朋友都有足够零食的世界。",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400"
      },
      rand: {
        name: "安·兰德",
        nickname: "个人主义小成就者 🏆💪",
        threeWordSummary: "有雄心 · 靠自己 · 理性",
        description: "你觉得'为自己着想'是好的——追求自己的理性兴趣是乖的，也对大家有好处。像兰德一样，你重视个人主义、成就和自由竞争。你觉得比赛让大家做得更好，不喜欢牺牲厉害小朋友去帮不厉害小朋友。",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400"
      },
      aristotle: {
        name: "亚里士多德",
        nickname: "逻辑小实践家 ⚖️📐",
        threeWordSummary: "理性 · 平衡 · 经验",
        description: "你相信'刚刚好'的黄金小中间——美德在两个极端之间。像亚里士多德一样，你用逻辑、观察和实践智慧过日子。你不是梦想家也不是小 cynic；你通过道理和习惯寻找平衡、目标和满足。",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400"
      },
      romanticism: {
        name: "浪漫主义哲学家",
        nickname: "情感小梦想家 🎨❤️",
        threeWordSummary: "直觉 · 艺术 · 激情",
        description: "你信任小感觉、直觉和想象力胜过冷冰冰的逻辑。像浪漫主义者一样，你觉得美、激情和个人表达是找到真相的小路。你认为儿歌、画画和大自然比科学书更能解释世界，你喜欢神奇、神秘和 heartfelt。",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400"
      },
      confucius: {
        name: "孔子（普通小朋友）",
        nickname: "普通小朋友 🧧🕊️",
        threeWordSummary: "平衡 · 和谐 · 传统",
        description: "你不是特别调皮也不是特别乖。你是让幼儿园不散架的小胶水。像孔子一样，你重视家人、传统，还有安安静静过好每一天不惹麻烦。你相信和谐、尊重老师和扮演好自己的角色。你是稳定可靠的小中心，让一切顺顺利利。",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400"
      },
      ubermensch: {
        name: "尼采的超厉害小朋友",
        nickname: "生活小大师 👑🚀",
        threeWordSummary: "超厉害 · 会创造 · 没约束",
        description: "你不走别人铺好的路；你自己铺路！你已经超越了'小羊羊'想法。你是一个生活小大师，一个现代尼采式小创造家，为自己写游戏规则。你把乱糟糟当成画画材料，不在乎别人夸不夸你，把自己当成自己小世界的艺术家。你就是超厉害小朋友——创造价值而不是跟着价值走。",
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=400"
      }
    }
  },
};
// Helper function to get translation for current language
export function getTranslation(language) {
  return translations[language] || translations.en;
}

// Helper to get question text by ID and language
export function getQuestionText(questionId, language) {
  const langData = translations[language] || translations.en;
  const question = langData.questions.find(q => q.id === questionId);
  let text = question ? question.text : `Question ${questionId}`;

  // Add random kaomoji for Ka mode
  if (language === 'ka' && KAOMOJI.length > 0) {
    // Use questionId to pick a deterministic kaomoji (so same question always gets same kaomoji)
    const kaomojiIndex = (questionId - 1) % KAOMOJI.length;
    text = `${text} ${KAOMOJI[kaomojiIndex]}`;
  }

  return text;
}

// Helper to get philosopher data by ID and language
export function getPhilosopherData(philosopherId, language) {
  const langData = translations[language] || translations.en;
  const philosopher = langData.philosophers[philosopherId];
  if (philosopher) {
    return philosopher;
  }
  // Fallback to English if not found
  return translations.en.philosophers[philosopherId] || {
    name: philosopherId,
    nickname: philosopherId,
    threeWordSummary: "",
    description: "",
  };
}

// English questions with weights (for scoring)
export const englishQuestions = translations.en.questions;

export default translations;