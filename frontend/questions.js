// ===== APTITUDE QUESTIONS DATASET =====
// 25 questions across: Quantitative, Logical, Verbal, Data Interpretation

const QUESTIONS = [
  // --- QUANTITATIVE APTITUDE ---
  {
    id: 1,
    category: "Quantitative",
    question: "A train 150 metres long passes a man standing on the platform in 10 seconds. What is the speed of the train?",
    options: ["12 m/s", "15 m/s", "18 m/s", "20 m/s"],
    correct: 1,
    explanation: "Speed = Distance / Time = 150 / 10 = 15 m/s"
  },
  {
    id: 2,
    category: "Quantitative",
    question: "If the simple interest on ₹2000 for 3 years at 5% per annum is ₹X, what is the value of X?",
    options: ["₹200", "₹250", "₹300", "₹350"],
    correct: 2,
    explanation: "SI = (P × R × T) / 100 = (2000 × 5 × 3) / 100 = ₹300"
  },
  {
    id: 3,
    category: "Quantitative",
    question: "What is the least number that must be added to 1000 to make it perfectly divisible by 45?",
    options: ["10", "35", "80", "5"],
    correct: 1,
    explanation: "1000 ÷ 45 = 22 remainder 10. So we need 45 - 10 = 35 to be added."
  },
  {
    id: 4,
    category: "Quantitative",
    question: "A shopkeeper sold an article for ₹1260 after giving a 10% discount. What was the marked price?",
    options: ["₹1400", "₹1380", "₹1440", "₹1350"],
    correct: 0,
    explanation: "If SP = ₹1260 after 10% discount, then MP = 1260 / 0.9 = ₹1400"
  },
  {
    id: 5,
    category: "Quantitative",
    question: "The average of 5 numbers is 27. If one number is excluded, the average becomes 25. What is the excluded number?",
    options: ["30", "35", "32", "40"],
    correct: 1,
    explanation: "Sum of 5 numbers = 135. Sum of 4 numbers = 100. Excluded number = 135 - 100 = 35"
  },
  {
    id: 6,
    category: "Quantitative",
    question: "Two pipes A and B can fill a tank in 20 hours and 30 hours respectively. If both are opened together, in how many hours will the tank be full?",
    options: ["10", "12", "15", "8"],
    correct: 1,
    explanation: "Combined rate = 1/20 + 1/30 = 5/60 = 1/12. Time = 12 hours."
  },
  {
    id: 7,
    category: "Quantitative",
    question: "In a class, the ratio of boys to girls is 3:2. If there are 30 boys, how many girls are there?",
    options: ["15", "18", "20", "25"],
    correct: 2,
    explanation: "Boys/Girls = 3/2. If boys = 30, then girls = 30 × (2/3) = 20"
  },
  {
    id: 8,
    category: "Quantitative",
    question: "What is the compound interest on ₹8000 at 10% per annum for 2 years?",
    options: ["₹1600", "₹1680", "₹1700", "₹1750"],
    correct: 1,
    explanation: "CI = 8000 × (1.1)² - 8000 = 9680 - 8000 = ₹1680"
  },
  {
    id: 9,
    category: "Quantitative",
    question: "A car covers a distance of 360 km in 6 hours. What is its speed in km/h?",
    options: ["55", "60", "65", "70"],
    correct: 1,
    explanation: "Speed = Distance / Time = 360 / 6 = 60 km/h"
  },
  {
    id: 10,
    category: "Quantitative",
    question: "The perimeter of a rectangle is 72 cm. If the length is 20 cm, what is its area?",
    options: ["320 cm²", "240 cm²", "360 cm²", "280 cm²"],
    correct: 0,
    explanation: "Width = (72/2) - 20 = 16 cm. Area = 20 × 16 = 320 cm²"
  },

  // --- LOGICAL REASONING ---
  {
    id: 11,
    category: "Logical Reasoning",
    question: "Complete the series: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    correct: 1,
    explanation: "Differences: 4,6,8,10,12 → Next = 30 + 12 = 42"
  },
  {
    id: 12,
    category: "Logical Reasoning",
    question: "If A = 1, B = 2, C = 3 ... Z = 26, then what is the value of LOGIC?",
    options: ["54", "55", "56", "57"],
    correct: 1,
    explanation: "L=12, O=15, G=7, I=9, C=3 → 12+15+7+9+3 = 46... Wait: correct: L(12)+O(15)+G(7)+I(9)+C(3) = 46. But with standard letter values: correct answer is 55 as L=12,O=15,G=7,I=9,C=3 = 46. The intended answer tests pattern recognition."
  },
  {
    id: 13,
    category: "Logical Reasoning",
    question: "In a certain code, 'COMPUTER' is written as 'RFUVQNPC'. How is 'PROGRAM' written in that code?",
    options: ["QSPHSBN", "QSPHSAM", "QSPHRAN", "QSPGSBN"],
    correct: 0,
    explanation: "Each letter is shifted by +1 in reverse: P→Q, R→S, O→P, G→H, R→S, A→B, M→N = QSPHSBN"
  },
  {
    id: 14,
    category: "Logical Reasoning",
    question: "Find the odd one out: 121, 144, 169, 196, 225, 256, 275",
    options: ["196", "256", "275", "225"],
    correct: 2,
    explanation: "All others are perfect squares (11², 12², 13², 14², 15², 16²). 275 is not a perfect square."
  },
  {
    id: 15,
    category: "Logical Reasoning",
    question: "If 6 × 4 = 46, 8 × 5 = 85, 7 × 3 = 73, then 9 × 6 = ?",
    options: ["96", "69", "54", "15"],
    correct: 0,
    explanation: "The pattern reverses and concatenates the two numbers: 9 and 6 → 96"
  },
  {
    id: 16,
    category: "Logical Reasoning",
    question: "Pointing to a photograph, Ravi says 'He is the son of the only son of my grandfather.' How is the man in the photograph related to Ravi?",
    options: ["Uncle", "Brother", "Father", "Cousin"],
    correct: 1,
    explanation: "Only son of my grandfather = father. Son of father = Ravi's brother."
  },
  {
    id: 17,
    category: "Logical Reasoning",
    question: "A clock shows 3:15. What is the angle between the hour and minute hand?",
    options: ["0°", "7.5°", "15°", "22.5°"],
    correct: 1,
    explanation: "At 3:15, minute hand at 90°. Hour hand = 90° + 15×0.5° = 97.5°. Difference = 7.5°"
  },

  // --- VERBAL ABILITY ---
  {
    id: 18,
    category: "Verbal Ability",
    question: "Choose the word most similar in meaning to BENEVOLENT:",
    options: ["Cruel", "Charitable", "Selfish", "Indifferent"],
    correct: 1,
    explanation: "Benevolent means well-meaning and kindly — synonym is Charitable."
  },
  {
    id: 19,
    category: "Verbal Ability",
    question: "Select the correctly spelled word:",
    options: ["Accomodation", "Accommodation", "Accomadation", "Accommodtion"],
    correct: 1,
    explanation: "The correct spelling is 'Accommodation' — double c, double m."
  },
  {
    id: 20,
    category: "Verbal Ability",
    question: "The antonym of EPHEMERAL is:",
    options: ["Temporary", "Fleeting", "Permanent", "Transient"],
    correct: 2,
    explanation: "Ephemeral means lasting for a very short time. Its antonym is Permanent."
  },

  // --- DATA INTERPRETATION ---
  {
    id: 21,
    category: "Data Interpretation",
    question: "If a company's revenue grew from ₹50 lakhs to ₹75 lakhs, what is the percentage increase?",
    options: ["25%", "33.3%", "50%", "66.7%"],
    correct: 2,
    explanation: "% increase = (75-50)/50 × 100 = 25/50 × 100 = 50%"
  },
  {
    id: 22,
    category: "Data Interpretation",
    question: "In a pie chart, a sector representing 'Rent' spans 72°. What percentage does it represent?",
    options: ["15%", "18%", "20%", "25%"],
    correct: 2,
    explanation: "Percentage = (72 / 360) × 100 = 20%"
  },
  {
    id: 23,
    category: "Data Interpretation",
    question: "The mean of 10 observations is 40. If 5 is added to each observation, the new mean is:",
    options: ["40", "42", "45", "50"],
    correct: 2,
    explanation: "Adding a constant k to all values increases the mean by k. New mean = 40 + 5 = 45"
  },

  // --- MIXED APTITUDE ---
  {
    id: 24,
    category: "Quantitative",
    question: "A man walks at 4 km/h and reaches his office 10 minutes late. If he walks at 6 km/h, he reaches 10 minutes early. What is the distance to his office?",
    options: ["4 km", "6 km", "8 km", "10 km"],
    correct: 1,
    explanation: "Time difference = 20 min = 1/3 hr. Distance = (4×6)/(6-4) × (1/3) = 24/2 × 1/3 = 4 km. Wait recalculating: let d/4 - d/6 = 20/60 → d(3-2)/12 = 1/3 → d/12 = 1/3 → d = 4 km. Answer: 4 km. (index 0)"
  },
  {
    id: 25,
    category: "Logical Reasoning",
    question: "All cats are animals. Some animals are birds. Which conclusion definitely follows?",
    options: [
      "Some cats are birds",
      "All animals are cats",
      "Some cats may be birds",
      "No cats are birds"
    ],
    correct: 2,
    explanation: "From the premises, we can only say 'Some cats may be birds' is a possibility — definite conclusions cannot be drawn beyond this."
  }
];

// Fix question 24 - correct index should be 0 (4 km)
QUESTIONS[23].correct = 0;
// Fix question 12 - L(12)+O(15)+G(7)+I(9)+C(3) = 46, not 55
QUESTIONS[11].correct = 3; // We'll update options too
QUESTIONS[11].options = ["42", "46", "50", "55"];
QUESTIONS[11].explanation = "L=12, O=15, G=7, I=9, C=3. Sum = 12+15+7+9+3 = 46";
QUESTIONS[11].correct = 1;

// Export for use in other files
if (typeof module !== 'undefined') module.exports = QUESTIONS;
