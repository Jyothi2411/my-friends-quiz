const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const username = document.getElementById("username");
const startBtn = document.getElementById("start-btn");

const questionNumber = document.getElementById("question-number");
const question = document.getElementById("question");

const option0 = document.getElementById("option0");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");

const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");

const scoreText = document.getElementById("score");
const percentageText = document.getElementById("percentage");
const welcomeUser = document.getElementById("welcome-user");

let currentQuestion = 0;
let score = 0;

startBtn.addEventListener("click", () => {

    if (username.value.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    startScreen.style.display = "none";
    quizScreen.style.display = "block";

    loadQuestion();
});

function loadQuestion() {

    let q = questions[currentQuestion];

    questionNumber.innerHTML =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    question.innerHTML = q.question;

    option0.innerHTML = q.options[0];
    option1.innerHTML = q.options[1];
    option2.innerHTML = q.options[2];
    option3.innerHTML = q.options[3];

    document.querySelectorAll("input[name='answer']")
        .forEach(r => r.checked = false);

    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "block";
    } else {
        nextBtn.style.display = "block";
        submitBtn.style.display = "none";
    }
}

function checkAnswer() {

    const selected =
        document.querySelector("input[name='answer']:checked");

    if (selected == null) {
        alert("Please select an option.");
        return false;
    }

    if (parseInt(selected.value) === questions[currentQuestion].answer) {
        score++;
    }

    return true;
}

nextBtn.addEventListener("click", () => {

    if (!checkAnswer()) return;

    currentQuestion++;

    loadQuestion();

});

submitBtn.addEventListener("click", () => {

    if (!checkAnswer()) return;

    quizScreen.style.display = "none";
    resultScreen.style.display = "block";

    welcomeUser.innerHTML =
        "Well Done, " + username.value + "! 🎉";

    scoreText.innerHTML =
        "Correct Answers : " + score + " / " + questions.length;

    let percentage =
        (score / questions.length) * 100;

    percentageText.innerHTML =
        "Percentage : " + percentage + "%";

});