/**
 * script.js
 * Purpose: All app functionality. Organized by modular functions.
 * External libraries imported at top if needed.
 * Uses ES6+ syntax and modules. No inline scripts in HTML.
 */

// SAT vocabulary foundation (sample, extend as needed)
const SAT_WORDS = [
  { word: "abate", definition: "to become less active, less intense, or less in amount", level: "beginner" },
  { word: "benevolent", definition: "well meaning and kindly", level: "intermediate" },
  { word: "candid", definition: "truthful and straightforward", level: "proficient" },
  { word: "debilitate", definition: "to weaken or cripple", level: "expert" }
  // ...Add up to 3500 words with levels assigned
];

// User state (simulate backend for now)
let userProgress = {
  level: null,
  questionsAnswered: 0,
  correctAnswers: 0
};

// DOM Elements
const levelSelection = document.getElementById("level-selection");
const quizSection = document.getElementById("quiz-section");
const quizTitle = document.getElementById("quiz-title");
const quizParagraph = document.getElementById("quiz-paragraph");
const blankOptions = document.getElementById("blank-options");
const multipleChoice = document.getElementById("multiple-choice");
const submitBtn = document.getElementById("submit-answer");
const scorecardSection = document.getElementById("scorecard-section");
const scoreDetails = document.getElementById("score-details");
const nextQuestionBtn = document.getElementById("next-question");
const userProgressSpan = document.getElementById("user-progress");

// Modular: Initialize app
function init() {
  levelSelection.addEventListener("click", handleLevelSelection);
  submitBtn.addEventListener("click", handleSubmitAnswer);
  nextQuestionBtn.addEventListener("click", loadNextQuestion);
  updateProgress();
}
document.addEventListener("DOMContentLoaded", init);

// Handle level selection
function handleLevelSelection(e) {
  if (e.target.matches("button[data-level]")) {
    userProgress.level = e.target.dataset.level;
    userProgress.questionsAnswered = 0;
    userProgress.correctAnswers = 0;
    levelSelection.classList.add("d-none");
    loadNextQuestion();
  }
}

// Load next quiz question based on level
function loadNextQuestion() {
  quizSection.classList.remove("d-none");
  scorecardSection.classList.add("d-none");
  // Choose a random SAT word at user's level
  const wordsAtLevel = SAT_WORDS.filter(w => w.level === userProgress.level);
  const question = wordsAtLevel[Math.floor(Math.random() * wordsAtLevel.length)];
  // Example paragraph with blank
  quizTitle.textContent = `Level: ${capitalize(userProgress.level)} Question`;
  quizParagraph.innerHTML = `The student's energy began to <span class="blank">[_______]</span> after hours of studying.`;
  // Fill blank options (words at this level)
  blankOptions.innerHTML = wordsAtLevel.map(w =>
    `<button class="btn btn-outline-secondary blank-option" data-word="${w.word}">${w.word}</button>`
  ).join("");
  // Multiple choice with definition on hover/click
  multipleChoice.innerHTML = wordsAtLevel.map(w =>
    `<span class="choice" data-word="${w.word}">${w.word}
       <span class="definition d-none">${w.definition}</span>
     </span>`
  ).join("");
  setupMultipleChoiceEvents();
}

// Multiple choice: show/hide definition on hover/click
function setupMultipleChoiceEvents() {
  multipleChoice.querySelectorAll(".choice").forEach(choice => {
    choice.addEventListener("mouseenter", () => {
      choice.querySelector(".definition").classList.remove("d-none");
    });
    choice.addEventListener("mouseleave", () => {
      choice.querySelector(".definition").classList.add("d-none");
    });
    choice.addEventListener("click", () => {
      multipleChoice.querySelectorAll(".choice").forEach(c => c.classList.remove("selected"));
      choice.classList.add("selected");
      choice.querySelector(".definition").classList.remove("d-none");
    });
  });
  // Blank option selection
  blankOptions.querySelectorAll(".blank-option").forEach(btn => {
    btn.addEventListener("click", () => {
      blankOptions.querySelectorAll(".blank-option").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
}

// Handle answer submission
function handleSubmitAnswer() {
  const selectedBlank = blankOptions.querySelector(".blank-option.selected");
  const selectedMC = multipleChoice.querySelector(".choice.selected");
  if (!selectedBlank && !selectedMC) return alert("Select an answer for the blank or multiple choice!");
  userProgress.questionsAnswered += 1;
  let isCorrect = false;
  // For demo: assume the first word is correct
  const correctWord = SAT_WORDS.find(w => w.level === userProgress.level).word;
  if ((selectedBlank && selectedBlank.dataset.word === correctWord) ||
      (selectedMC && selectedMC.dataset.word === correctWord)) {
    isCorrect = true;
    userProgress.correctAnswers += 1;
  }
  showScorecard(isCorrect, correctWord);
}

// Show scorecard after each question
function showScorecard(isCorrect, correctWord) {
  quizSection.classList.add("d-none");
  scorecardSection.classList.remove("d-none");
  scoreDetails.innerHTML = `
    <strong>${isCorrect ? "Correct!" : "Incorrect."}</strong>
    <br>The correct word was: <span class="text-primary">${correctWord}</span>
    <br>Your score: ${userProgress.correctAnswers} / ${userProgress.questionsAnswered}
  `;
  updateProgress();
}

// Update progress bar/text
function updateProgress() {
  const percent = userProgress.questionsAnswered
    ? Math.round((userProgress.correctAnswers / userProgress.questionsAnswered) * 100)
    : 0;
  userProgressSpan.textContent = `Progress: ${percent}%`;
}

// Helper
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// TODO for backend integration:
// - Persist userProgress and history in database
// - Serve SAT_WORDS and paragraphs dynamically
// - Track level advancement and unlock harder questions
// - Add login/auth for users