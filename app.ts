import type { Question, Answers } from "./Types";

const questions: Question[] = [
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

let currentQuestion: Question;
let currentQuestionPointer = -1;

const nextButton = document.getElementById("nextBtn") as HTMLButtonElement;
nextButton.addEventListener("click", nextQuestion);

const showButton = document.getElementById("showBtn") as HTMLButtonElement;
showButton.addEventListener("click", showSolution);

function renderQuestion(question: Question) {
  const questionDiv = document.createElement("div");
  questionDiv.id = String(question.id);
  questionDiv.classList.add("question");

  const questionTitle = document.createElement("div");
  questionTitle.classList.add("question-title");
  questionTitle.appendChild(document.createTextNode(question.question));

  const questionAnswers = document.createElement("div");
  questionAnswers.classList.add("question-answers");

  const answersCopy: Answers[] = [];
  question.answers.forEach((answer) => {
    answersCopy.push(answer);
  });

  while (answersCopy.length > 0) {
    const randomPointer = Math.floor(Math.random() * answersCopy.length);
    const answer = answersCopy.splice(randomPointer, 1)[0];

    if (!answer) return;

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

  document.getElementById("display-question")?.appendChild(questionDiv);
}

function nextQuestion() {
  if (currentQuestion) {
    document.getElementById(String(currentQuestion.id))?.remove();
  }

  if (currentQuestionPointer + 1 < questions.length) {
    currentQuestionPointer++;
  } else {
    currentQuestionPointer = 0;
  }

  currentQuestion = questions[currentQuestionPointer]!;

  renderQuestion(currentQuestion);
}

function validate(answerId: string) {
  const correctAnswer = currentQuestion.answers.find((answer) => {
    return answer.correct;
  });

  if (!correctAnswer) return;

  if (correctAnswer.id === answerId) {
    document.getElementById(String(answerId))?.classList.add("correct");
  } else {
    document.getElementById(String(answerId))?.classList.add("incorrect");
    document.getElementById(correctAnswer.id)?.classList.add("correct");
  }
}

function showSolution() {
  const correctAnswer = currentQuestion.answers.find((answer) => {
    return answer.correct;
  });

  if (!correctAnswer) return;

  document.getElementById(correctAnswer.id)?.classList.add("correct");
}
