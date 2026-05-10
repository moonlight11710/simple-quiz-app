const questions = [
  {
    question: "What is the largest planet in our solar system?",
    explanation:
      "Jupiter is the largest planet in our solar system—more massive than all other planets combined.",
    answers: [
      { text: "Earth", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Mars", correct: false },
      { text: "Venus", correct: false }
    ]
  },

  {
    question: "How many continents are there on Earth?",
    explanation:
      "The commonly taught model lists seven continents: Africa, Antarctica, Asia, Europe, North America, Oceania, and South America.",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },

  {
    question: "Which animal is known as the King of the Jungle?",
    explanation:
      "Lions are traditionally called the king of the jungle (even though they usually live in grasslands and savannas).",
    answers: [
      { text: "Tiger", correct: false },
      { text: "Elephant", correct: false },
      { text: "Lion", correct: true },
      { text: "Leopard", correct: false }
    ]
  },

  {
    question: "What is the boiling point of water?",
    explanation:
      "At standard atmospheric pressure (sea level), pure water boils at 100°C (212°F).",
    answers: [
      { text: "90°C", correct: false },
      { text: "100°C", correct: true },
      { text: "80°C", correct: false },
      { text: "120°C", correct: false }
    ]
  },

  {
    question: "Which is the fastest land animal?",
    explanation:
      "The cheetah is the fastest land animal over short distances, reaching speeds around 60–70 mph.",
    answers: [
      { text: "Cheetah", correct: true },
      { text: "Lion", correct: false },
      { text: "Horse", correct: false },
      { text: "Leopard", correct: false }
    ]
  },

  {
    question: "What is the capital of France?",
    explanation: "Paris has been France’s capital for centuries and is its political and cultural center.",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
      { text: "Paris", correct: true },
      { text: "Rome", correct: false }
    ]
  },

  {
    question: "Which planet is known as the Red Planet?",
    explanation:
      "Mars appears reddish because iron oxide (rust) dust covers much of its surface.",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Mercury", correct: false },
      { text: "Saturn", correct: false }
    ]
  },

  {
    question: "How many legs does a spider have?",
    explanation: "Spiders are arachnids and characteristically have eight legs (not six like insects).",
    answers: [
      { text: "6", correct: false },
      { text: "8", correct: true },
      { text: "10", correct: false },
      { text: "12", correct: false }
    ]
  },

  {
    question: "What is the smallest prime number?",
    explanation:
      "A prime is a natural number greater than 1 with no positive divisors other than 1 and itself—the smallest is 2.",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false }
    ]
  },

  {
    question: "Which ocean is the largest?",
    explanation:
      "The Pacific Ocean is the largest and deepest ocean, covering roughly one-third of Earth’s surface.",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true }
    ]
  },

  {
    question: "What is the main source of energy for Earth?",
    explanation:
      "Solar radiation from the Sun drives weather, climates, ecosystems, and most energy flow on Earth’s surface.",
    answers: [
      { text: "The Moon", correct: false },
      { text: "The Sun", correct: true },
      { text: "Wind", correct: false },
      { text: "Coal", correct: false }
    ]
  },

  {
    question: "Which bird is known for mimicking human speech?",
    explanation:
      "Many parrots and parakeets can mimic sounds and speech; they’re among the most famous talking birds.",
    answers: [
      { text: "Eagle", correct: false },
      { text: "Parrot", correct: true },
      { text: "Sparrow", correct: false },
      { text: "Penguin", correct: false }
    ]
  },

  {
    question: "How many sides does a hexagon have?",
    explanation:
      "The Greek prefix \"hex-\" means six—a hexagon is any six-sided polygon.",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: true },
      { text: "7", correct: false },
      { text: "8", correct: false }
    ]
  },

  {
    question: "What is the hardest natural substance on Earth?",
    explanation:
      "Diamond, a form of carbon, tops the Mohs hardness scale among naturally occurring minerals.",
    answers: [
      { text: "Gold", correct: false },
      { text: "Iron", correct: false },
      { text: "Diamond", correct: true },
      { text: "Quartz", correct: false }
    ]
  },

  {
    question: "Which country is famous for the Great Pyramids?",
    explanation:
      "The Great Pyramid of Giza and nearby pyramids are in Egypt on the outskirts of Cairo.",
    answers: [
      { text: "Mexico", correct: false },
      { text: "Egypt", correct: true },
      { text: "India", correct: false },
      { text: "Peru", correct: false }
    ]
  }
];

const questionNumberElement = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const submitButton = document.getElementById("submit-btn");
const playAgainButton = document.getElementById("play-again-btn");

let currentQuestionIndex = 0;
let score = 0;
let quizResults = [];
let submittedCurrentQuestion = false;

startQuiz();

function getCorrectAnswerText(q) {
  const correct = q.answers.find((a) => a.correct);
  return correct ? correct.text : "";
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quizResults = [];
  questionNumberElement.hidden = false;
  answerButtons.hidden = false;
  questionElement.classList.remove("results-block");
  playAgainButton.hidden = true;
  showQuestion();
}

function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex];
  const n = currentQuestionIndex + 1;
  const total = questions.length;

  questionNumberElement.textContent = `Question ${n} of ${total}`;
  questionNumberElement.hidden = false;
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer.text;
    button.classList.add("btn");
    button.dataset.correct = String(answer.correct);
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  submittedCurrentQuestion = false;
  playAgainButton.hidden = true;
  submitButton.hidden = true;
  submitButton.disabled = true;

  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  if (submittedCurrentQuestion) return;

  const selectedBtn = e.target;
  Array.from(answerButtons.children).forEach((button) => {
    button.classList.remove("selected");
  });
  selectedBtn.classList.add("selected");
  submitButton.disabled = false;
  submitButton.hidden = false;
}

function submitAnswer() {
  if (submittedCurrentQuestion) return;

  const selectedBtn = answerButtons.querySelector(".btn.selected");
  if (!selectedBtn) return;

  submittedCurrentQuestion = true;

  const currentQuestion = questions[currentQuestionIndex];
  const userAnswerText = selectedBtn.textContent;
  const isCorrect = selectedBtn.dataset.correct === "true";

  quizResults.push({
    questionNum: currentQuestionIndex + 1,
    question: currentQuestion.question,
    userAnswer: userAnswerText,
    correctAnswer: getCorrectAnswerText(currentQuestion),
    isCorrect,
    explanation: currentQuestion.explanation,
  });

  if (isCorrect) {
    score++;
  }

  Array.from(answerButtons.children).forEach((button) => {
    button.disabled = true;
    button.classList.remove("selected");
  });

  submitButton.hidden = true;

  handleNextButton();
}

function showScore() {
  resetState();
  submittedCurrentQuestion = true;

  questionNumberElement.hidden = true;
  answerButtons.hidden = true;
  submitButton.hidden = true;

  questionElement.classList.add("results-block");

  const itemsHtml = quizResults
    .map((r) => {
      const status = r.isCorrect ? "Correct" : "Wrong";
      const statusClass = r.isCorrect ? "result-correct" : "result-wrong";
      const yourPick = `<p class="result-detail"><span class="result-label">Your answer:</span> ${escapeHtml(
        r.userAnswer
      )}</p>`;

      return `
        <article class="result-item ${statusClass}">
          <h3 class="result-q">Question ${r.questionNum}</h3>
          <p class="result-question-text">${escapeHtml(r.question)}</p>
          <p class="result-summary"><strong>${status}</strong> — correct answer: <strong>${escapeHtml(
        r.correctAnswer
      )}</strong></p>
          ${yourPick}
          <p class="result-explanation">${escapeHtml(r.explanation)}</p>
        </article>
      `;
    })
    .join("");

  questionElement.innerHTML = `
    <p class="score-headline">You scored ${score} out of ${questions.length}</p>
    <div class="results-list">${itemsHtml}</div>
  `;

  playAgainButton.hidden = false;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function handleNextButton() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

submitButton.addEventListener("click", submitAnswer);

playAgainButton.addEventListener("click", () => {
  answerButtons.hidden = false;
  startQuiz();
});