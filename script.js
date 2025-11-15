// Quiz Questions Array
const questions = [
  {
    question: "What is the full meaning of SQI?",
    options: [
      "Strong Quantitative Intelligence",
      "Soft Quest Incorporated",
      "Simple Query Interface",
      "Software Quality Institute"
    ],
    correctAnswer: 3, // Index 3 (Software Quality Institute)
    values: ["strong", "soft", "simple", "software"]
  },
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink and Text Markup Language"
    ],
    correctAnswer: 0,
    values: ["html1", "html2", "html3", "html4"]
  },
  {
    question: "What is the purpose of CSS?",
    options: [
      "To structure web pages",
      "To style and format web pages",
      "To add interactivity to web pages",
      "To store data"
    ],
    correctAnswer: 1,
    values: ["css1", "css2", "css3", "css4"]
  },
  {
    question: "Which JavaScript method is used to select an element by ID?",
    options: [
      "getElementById()",
      "querySelector()",
      "getElementsByTagName()",
      "getElementByClass()"
    ],
    correctAnswer: 0,
    values: ["js1", "js2", "js3", "js4"]
  },
  {
    question: "What is the default time limit for this quiz?",
    options: [
      "60 seconds",
      "90 seconds",
      "120 seconds",
      "180 seconds"
    ],
    correctAnswer: 2,
    values: ["time1", "time2", "time3", "time4"]
  }
];

// Quiz State
let currentQuestionIndex = 0;
let userAnswers = {};
let timeLeft = 120; // 120 seconds as mentioned in instructions
let timerInterval = null;
let quizSubmitted = false;

// DOM Elements
const questionText = document.getElementById("question-text");
const choiceList = document.querySelector(".choice-list");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const timerElement = document.getElementById("timer");
const quizForm = document.getElementById("quiz-form");
const quizContainer = document.querySelector(".quiz-container");
const resultContainer = document.getElementById("result-container");
const scoreElement = document.getElementById("score");
const totalQuestionsElement = document.getElementById("total-questions");
const percentageElement = document.getElementById("percentage");
const restartBtn = document.getElementById("restart-btn");

// Initialize Quiz
function initQuiz() {
  if (!questionText || !choiceList) return;
  
  displayQuestion();
  updateButtons();
  startTimer();
  
  // Event Listeners
  prevBtn.addEventListener("click", goToPreviousQuestion);
  nextBtn.addEventListener("click", goToNextQuestion);
  submitBtn.addEventListener("click", submitQuiz);
  restartBtn.addEventListener("click", restartQuiz);
  
  // Save answer when radio button is selected
  const radioButtons = document.querySelectorAll('input[name="answer"]');
  radioButtons.forEach(radio => {
    radio.addEventListener("change", saveAnswer);
  });
}

// Display Current Question
function displayQuestion() {
  if (currentQuestionIndex >= questions.length) return;
  
  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  
  // Clear previous choices
  choiceList.innerHTML = "";
  
  // Create new choice options
  const optionLabels = ["a", "b", "c", "d"];
  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement("li");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = currentQuestion.values[index];
    input.id = `option-${index}`;
    
    // Check if this option was previously selected
    if (userAnswers[currentQuestionIndex] === currentQuestion.values[index]) {
      input.checked = true;
    }
    
    const label = document.createElement("label");
    label.htmlFor = `option-${index}`;
    label.className = "choice-label";
    label.textContent = `${optionLabels[index]}) ${option}`;
    
    li.appendChild(input);
    li.appendChild(label);
    choiceList.appendChild(li);
    
    // Add event listener to save answer
    input.addEventListener("change", saveAnswer);
  });
  
  updateButtons();
}

// Save User Answer
function saveAnswer() {
  const selectedAnswer = document.querySelector('input[name="answer"]:checked');
  if (selectedAnswer) {
    userAnswers[currentQuestionIndex] = selectedAnswer.value;
  }
}

// Go to Next Question
function goToNextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    displayQuestion();
  }
}

// Go to Previous Question
function goToPreviousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    displayQuestion();
  }
}

// Update Button States
function updateButtons() {
  // Previous button
  if (currentQuestionIndex === 0) {
    prevBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
  }
  
  // Next button
  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.disabled = true;
  } else {
    nextBtn.disabled = false;
  }
  
  // Submit button is always visible and enabled
  submitBtn.style.display = "block";
  submitBtn.disabled = false;
}

// Start Countdown Timer
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;
    
    // Change color when time is running out
    if (timeLeft <= 30) {
      timerElement.style.color = "#f03e3e";
    } else {
      timerElement.style.color = "#fff";
    }
    
    // Auto-submit when time runs out
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitQuiz();
      alert("Time's up! Quiz submitted automatically.");
    }
  }, 1000);
}

// Submit Quiz
function submitQuiz() {
  if (quizSubmitted) return;
  
  // Check if all questions are answered
  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = questions.length;
  
  // Warn user if not all questions are answered
  if (answeredCount < totalQuestions) {
    const unansweredCount = totalQuestions - answeredCount;
    const confirmMessage = `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit the quiz?`;
    if (!confirm(confirmMessage)) {
      return; // User cancelled, don't submit
    }
  }
  
  // Clear timer
  clearInterval(timerInterval);
  quizSubmitted = true;
  
  // Calculate score
  let score = 0;
  questions.forEach((question, index) => {
    const userAnswer = userAnswers[index];
    const correctValue = question.values[question.correctAnswer];
    if (userAnswer === correctValue) {
      score++;
    }
  });
  
  // Display results
  displayResults(score);
}

// Display Results
function displayResults(score) {
  // Hide quiz form and buttons
  quizForm.style.display = "none";
  document.querySelector(".quiz-button-box").style.display = "none";
  
  // Show result container
  resultContainer.style.display = "block";
  
  // Update result text
  scoreElement.textContent = score;
  totalQuestionsElement.textContent = questions.length;
  const percentage = Math.round((score / questions.length) * 100);
  percentageElement.textContent = `${percentage}%`;
  
  // Change color based on performance
  if (percentage >= 80) {
    percentageElement.style.color = "#1c5f29"; // Green
  } else if (percentage >= 50) {
    percentageElement.style.color = "#fab005"; // Yellow
  } else {
    percentageElement.style.color = "#f03e3e"; // Red
  }
}

// Restart Quiz
function restartQuiz() {
  // Reset state
  currentQuestionIndex = 0;
  userAnswers = {};
  timeLeft = 120;
  quizSubmitted = false;
  
  // Reset UI
  quizForm.style.display = "block";
  document.querySelector(".quiz-button-box").style.display = "flex";
  resultContainer.style.display = "none";
  timerElement.textContent = timeLeft;
  timerElement.style.color = "#fff";
  
  // Restart quiz
  displayQuestion();
  startTimer();
}

// Initialize when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initQuiz);
} else {
  initQuiz();
}

