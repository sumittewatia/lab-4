// 1. Quiz questions array (minimum 5 questions as required)
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Who is the President of Russia?",
    answer: "vladimir putin"
  },
  {
    question: "Which language is used for web development?",
    answer: "javascript"
  }
];

// 2. Function to run the quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  // 4. Loop through all questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Prompt user for input
    const userInput = prompt(`Q${i + 1}: ${quizQuestions[i].question}`);

    // Handle if user clicks Cancel (userInput is null)
    if (userInput === null) {
      alert(`Quiz cancelled! Correct answer was: ${quizQuestions[i].answer}`);
      continue;
    }

    // 6. Normalize user input and expected answer
    const normalizedInput = userInput.toLowerCase().trim();
    const expectedAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7 & 8. Check answer, update score, and show immediate feedback
    if (normalizedInput === expectedAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 9. Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();