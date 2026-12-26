// List of questions. "answer" is the position of the correct option (0 to 3).
const questions = [
  { q: "What does CPU stand for?",
    options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Utility"], answer: 1 },
  { q: "Which of these is an input device?",
    options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2 },
  { q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
  { q: "Which language is used to style web pages?",
    options: ["HTML", "Python", "Java", "CSS"], answer: 3 },
  { q: "Which memory is volatile?",
    options: ["ROM", "RAM", "Hard Disk", "DVD"], answer: 1 },
  { q: "What is the binary form of decimal 5?",
    options: ["100", "110", "101", "111"], answer: 2 },
  { q: "Which data structure follows LIFO?",
    options: ["Stack", "Queue", "Array", "Tree"], answer: 0 },
  { q: "Which of these is an operating system?",
    options: ["MS Word", "Google Chrome", "Oracle", "Linux"], answer: 3 },
  { q: "What does SQL stand for?",
    options: ["Simple Query Language", "Structured Query Language", "Sequential Question Language", "System Query Logic"], answer: 1 },
  { q: "Who is known as the father of the computer?",
    options: ["Bill Gates", "Alan Turing", "Charles Babbage", "Tim Berners-Lee"], answer: 2 }
];

let current = 0;     // current question number
let score = 0;       // correct answers
let selected = null; // option chosen by the user

// Shortcut to get an element by its id
const $ = (id) => document.getElementById(id);

// Show one screen and hide the others
function showScreen(name) {
  ["home", "quiz", "result"].forEach((id) => $(id).classList.toggle("hide", id !== name));
}

function startQuiz() {
  current = 0;
  score = 0;
  showScreen("quiz");
  showQuestion();
}

function showQuestion() {
  const item = questions[current];
  selected = null;

  $("progress-text").textContent = `Question ${current + 1} of ${questions.length}`;
  $("progress-bar").style.width = `${((current + 1) / questions.length) * 100}%`;
  $("question").textContent = item.q;
  $("next-btn").disabled = true;
  $("next-btn").textContent = current === questions.length - 1 ? "Finish Quiz" : "Next Question";

  $("options").innerHTML = "";
  item.options.forEach((text, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = text;
    button.onclick = () => selectOption(button, index);
    $("options").appendChild(button);
  });
}

function selectOption(button, index) {
  selected = index;
  document.querySelectorAll(".option").forEach((b) => b.classList.remove("selected"));
  button.classList.add("selected");
  $("next-btn").disabled = false;
}

function nextQuestion() {
  if (selected === questions[current].answer) score++;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const percent = Math.round((score / questions.length) * 100);
  showScreen("result");
  $("percentage").textContent = `${percent}%`;
  $("score").textContent = `Your Score: ${score} / ${questions.length}`;

  if (percent >= 80) $("message").textContent = "Excellent work!";
  else if (percent >= 50) $("message").textContent = "Good job! Keep practising.";
  else $("message").textContent = "Keep learning and try again.";
}

$("start-btn").onclick = startQuiz;
$("next-btn").onclick = nextQuestion;
$("restart-btn").onclick = startQuiz;
