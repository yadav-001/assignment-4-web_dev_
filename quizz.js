const quizQuestions = [
    {
        question: "Which is the largest planet in our solar system?",
        answer: "jupiter"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "What is 10 multiplied by 5?",
        answer: "50"
    },
    {
        question: "What is the chemical formula of water?",
        answer: "h2o"
    },
    {
        question: "Which month comes first in a year?",
        answer: "january"
    }
];
function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);
        userAnswer = (userAnswer || "").toLowerCase().trim();
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}


runQuiz();
