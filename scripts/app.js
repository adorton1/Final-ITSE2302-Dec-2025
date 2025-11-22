//this is the main JavaScript file for the Star Wars quiz application. It initializes the quiz, handles user interactions, and manages the quiz state. The file imports various question formatting functions and the function to fetch character data from the Star Wars API (SWAPI). It also includes event listeners for starting the quiz, navigating through questions, and restarting the quiz. The quiz state is tracked using variables for the current question index and the user's score. The file also includes a function to display questions and options, as well as a progress bar to indicate the user's progress through the quiz.
//includes a for loop to validate the generated questions and log their validity to the console. This helps ensure that each question object has the necessary properties and is correctly formatted before being displayed to the user.

//adding to track quiz state and score
let quiz = [];
let currentQuestionIndex = 0;
let score = 0;

//import all the question files, and the animation
import { fetchCharacters } from './api/fetchCharacters.js';
import { formatBirthYearQuestion } from './questions/formatBirthYear.js';
import { formatHomeworldQuestion } from './questions/formatHomeworld.js';
import { formatSpeciesQuestion } from './questions/formatSpecies.js';
import { formatFilmQuestion } from './questions/formatFilmQuestion.js';
import { formatStarshipQuestion } from './questions/formatStarshipQuestion.js';
import { formatVehicleQuestion } from './questions/formatVehiclesQuestion.js';
import { drawDeathStarProgress } from './deathstar.js';


// Event listener for the start button to initialize the quiz and display the first question. It also includes a console log to validate the generated questions.
document.getElementById("start-button").addEventListener("click", async () => {
  document.getElementById("intro-screen").style.display = "none";
  document.getElementById("question-container").style.display = "block";

  const characters = await fetchCharacters();
  quiz = await Promise.all(
    characters.slice(0, 5).map(generateMixedQuestion)
  );
 for (let i = 0; i < quiz.length; i++) {
  const q = quiz[i];
  const isValid =
    typeof q.question === "string" &&
    Array.isArray(q.options) &&
    q.options.length >= 2 &&
    typeof q.answer === "string";

  console.log(`Question ${i + 1} is ${isValid ? "valid ✅" : "invalid ❌"}`);
}

  displayQuestion(quiz[currentQuestionIndex]);
});

// Mixed question generator
async function generateMixedQuestion(character) {
  const generators = [formatBirthYearQuestion, formatHomeworldQuestion, formatSpeciesQuestion, formatFilmQuestion, formatStarshipQuestion, formatVehicleQuestion];
  const random = generators[Math.floor(Math.random() * generators.length)];
  return await random(character);
}

// Initialize quiz when DOM is ready
async function initQuiz() {
  const characters = await fetchCharacters();
  quiz = await Promise.all(
    characters.slice(0, 5).map(generateMixedQuestion)
  );

  currentQuestionIndex = 0;
  displayQuestion(quiz[currentQuestionIndex]);
}

//displayQuestion() function!!!!!!!!
function displayQuestion(questionObj) {
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const nextButton = document.getElementById("next-button");
  const feedback = document.getElementById("feedback");

  questionText.textContent = questionObj.question;
  optionsContainer.innerHTML = "";
  feedback.textContent = "";
  nextButton.style.display = "none"; // Hide initially

  let answered = false; // Track if user has answered

  questionObj.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-button");

    button.addEventListener("click", () => {
      if (answered) return; // Prevent double answers
      answered = true;

      // Disable all buttons after an answer is selected
      document.querySelectorAll(".option-button").forEach(btn => btn.disabled = true);

            if (option === questionObj.answer) {
        feedback.textContent = "✅ Correct!";
        feedback.style.color = "green";
        score++; //increment score
      } else {
        feedback.textContent = `❌ Wrong. The correct answer is ${questionObj.answer}.`;
        feedback.style.color = "red";
      }

      // Update Death Star animation after answering
      drawDeathStarProgress(currentQuestionIndex + 1, quiz.length);

      //show after answering
      nextButton.style.display = "block"; 
    });

    optionsContainer.appendChild(button);
    
  });
}


//progress bar animation function
function updateProgressBar() {
  const progressBar = document.getElementById("progress-bar");
  const percent = ((currentQuestionIndex)/quiz.length) * 100;
  progressBar.style.width = `${Math.min(percent, 100)}%`;
}

//NEXT button handler!!!!!  function increments the current question index, updates the progress bar, and displays the next question. 
// note: added in pieces If the user has completed all questions, it shows the final score and a restart button.
document.getElementById('next-button').addEventListener('click', () => {
  currentQuestionIndex++;
  console.log("Next question index:", currentQuestionIndex);

  updateProgressBar();

  if (currentQuestionIndex < quiz.length) {
    displayQuestion(quiz[currentQuestionIndex]);
  } else {
    document.getElementById('question-text').textContent = 'Quiz Completed!';
    document.getElementById('options-container').innerHTML = '';
    document.getElementById('feedback').textContent = `Your galactic score is ${score} out of ${quiz.length}. Welcome to the Dark Side!`;
    document.getElementById('next-button').style.display = 'none';
    document.getElementById('restart-button').style.display = 'block';
    const finalScore = document.getElementById("final-score");
finalScore.textContent = `🎯 Mission Complete! You scored ${score} out of ${quiz.length}.`;
finalScore.style.display = "block";

// Trigger animation 
setTimeout(() => {
  finalScore.classList.add("show");
}, 100); 
  } 
  });

//RESTART button handler!!!!! 
document.getElementById("restart-button").addEventListener("click", async () => {
  score = 0;
  currentQuestionIndex = 0;
  //reset final score animation
  const finalScore = document.getElementById("final-score");
  finalScore.textContent = "";
  finalScore.style.display = "none";
  finalScore.classList.remove("show");
  // Hide restart btn
  document.getElementById("restart-button").style.display = "none";
  //regnerate quiz
  const characters = await fetchCharacters();
  quiz = await Promise.all(
    characters.slice(0, 5).map(generateMixedQuestion)
  );
  displayQuestion(quiz[currentQuestionIndex]);
  //reset progress bar
  document.getElementById("progress-bar").style.width = "0%"; 
  // Reset Death Star animation
  drawDeathStarProgress(0, quiz.length);
  
});

// Start the quiz when page loads
// initQuiz();


