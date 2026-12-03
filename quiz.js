// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// Function to run the quiz
function runQuiz() {

    let score = 0; // Initialize score

    // Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Handle cancellation
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Check answer (case-insensitive and trimmed)
        if (
            userAnswer.toLowerCase().trim() ===
            quizQuestions[i].answer.toLowerCase().trim()
        ) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    // Display final score
    alert(
        "Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length
    );
}

// Start the quiz
runQuiz();