const questions = [
    {
        id: 1,
        question: "Was ist die Hauptstadt von Deutschland?",
        answers: [
            {
                id: "a",
                text: "München",
                correct: false,
            },
            {
                id: "b",
                text: "Berlin",
                correct: true,
            },
            {
                id: "c",
                text: "Hamburg",
                correct: false,
            },
            {
                id: "d",
                text: "Hannover",
                correct: false,
            },
        ],
    },
    {
        id: 2,
        question: "Was ist die Hauptstadt von Frankreich?",
        answers: [
            {
                id: "a",
                text: "Lyon",
                correct: false,
            },
            {
                id: "b",
                text: "Paris",
                correct: true,
            },
            {
                id: "c",
                text: "Bordeaux",
                correct: false,
            },
            {
                id: "d",
                text: "Marseille",
                correct: false,
            },
        ],
    },
];
let currentQuestion;
let currentQuestionPointer = -1;
const nextButton = document.getElementById("nextBtn");
nextButton.addEventListener("click", nextQuestion);
const showButton = document.getElementById("showBtn");
showButton.addEventListener("click", showSolution);
function renderQuestion(question) {
    var _a;
    const questionDiv = document.createElement("div");
    questionDiv.id = String(question.id);
    questionDiv.classList.add("question");
    const questionTitle = document.createElement("div");
    questionTitle.classList.add("question-title");
    questionTitle.appendChild(document.createTextNode(question.question));
    const questionAnswers = document.createElement("div");
    questionAnswers.classList.add("question-answers");
    const answersCopy = [];
    question.answers.forEach((answer) => {
        answersCopy.push(answer);
    });
    while (answersCopy.length > 0) {
        const randomPointer = Math.floor(Math.random() * answersCopy.length);
        const answer = answersCopy.splice(randomPointer, 1)[0];
        if (!answer)
            return;
        const answerDiv = document.createElement("button");
        answerDiv.id = answer.id;
        // answerDiv.setAttribute("onclick", `validate("${answer.id}")`);
        answerDiv.addEventListener("click", () => validate(answer.id));
        answerDiv.classList.add("answer");
        answerDiv.appendChild(document.createTextNode(answer.text));
        questionAnswers.appendChild(answerDiv);
    }
    questionDiv.appendChild(questionTitle);
    questionDiv.appendChild(questionAnswers);
    (_a = document.getElementById("display-question")) === null || _a === void 0 ? void 0 : _a.appendChild(questionDiv);
}
function nextQuestion() {
    var _a;
    if (currentQuestion) {
        (_a = document.getElementById(String(currentQuestion.id))) === null || _a === void 0 ? void 0 : _a.remove();
    }
    if (questions.length === 0)
        return;
    if (currentQuestionPointer + 1 < questions.length) {
        currentQuestionPointer++;
    }
    else {
        currentQuestionPointer = 0;
    }
    currentQuestion = questions[currentQuestionPointer];
    renderQuestion(currentQuestion);
}
function validate(answerId) {
    var _a, _b, _c;
    const correctAnswer = currentQuestion.answers.find((answer) => {
        return answer.correct;
    });
    if (!correctAnswer)
        return;
    if (correctAnswer.id === answerId) {
        (_a = document.getElementById(String(answerId))) === null || _a === void 0 ? void 0 : _a.classList.add("correct");
    }
    else {
        (_b = document.getElementById(String(answerId))) === null || _b === void 0 ? void 0 : _b.classList.add("incorrect");
        (_c = document.getElementById(correctAnswer.id)) === null || _c === void 0 ? void 0 : _c.classList.add("correct");
    }
}
function showSolution() {
    var _a;
    const correctAnswer = currentQuestion.answers.find((answer) => {
        return answer.correct;
    });
    if (!correctAnswer)
        return;
    (_a = document.getElementById(correctAnswer.id)) === null || _a === void 0 ? void 0 : _a.classList.add("correct");
}
export {};
//# sourceMappingURL=app.js.map