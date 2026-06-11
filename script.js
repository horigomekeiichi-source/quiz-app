const questions = [
  {
    text: "日本で最も長い川はどれですか？",
    choices: ["信濃川", "利根川", "石狩川", "四万十川"],
    correct: 0,
  },
  {
    text: "太陽系の惑星の中で最も大きいのはどれですか？",
    choices: ["土星", "天王星", "木星", "海王星"],
    correct: 2,
  },
  {
    text: "光の速さは真空中でおよそ何万 km/s ですか？",
    choices: ["3万 km/s", "30万 km/s", "300万 km/s", "3000万 km/s"],
    correct: 1,
  },
  {
    text: "世界で最も国土面積が広い国はどこですか？",
    choices: ["カナダ", "アメリカ", "中国", "ロシア"],
    correct: 3,
  },
  {
    text: "人体の臓器の中で最も大きいものはどれですか？",
    choices: ["肝臓", "皮膚", "肺", "腸"],
    correct: 1,
  },
];

function getScoreMessage(score, total) {
  if (score === total) return "全問正解！さすがです！";
  if (score >= total * 0.9) return "素晴らしい結果です！";
  if (score >= total * 0.6) return "なかなか良いですね！";
  if (score >= total * 0.3) return "惜しい！復習してみましょう。";
  return "もう少し頑張りましょう！";
}

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionCount = document.getElementById("question-count");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const feedbackIcon = document.getElementById("feedback-icon");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

document.getElementById("start-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goNext);
document.getElementById("retry-btn").addEventListener("click", startQuiz);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  answered = false;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  answered = false;

  questionCount.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = q.text;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });

  feedback.className = "feedback hidden";
  nextBtn.classList.add("hidden");
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === q.correct) {
    score++;
    buttons[selectedIndex].classList.add("correct");
    feedback.className = "feedback correct";
    feedbackIcon.textContent = "⭕";
    feedbackText.textContent = "正解！";
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    buttons[q.correct].classList.add("highlight");
    feedback.className = "feedback incorrect";
    feedbackIcon.textContent = "❌";
    feedbackText.textContent = `不正解。正解は「${q.choices[q.correct]}」です。`;
  }

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? "結果を見る" : "次の問題へ →";
  nextBtn.classList.remove("hidden");
}

function goNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressFill.style.width = "100%";
  document.getElementById("score-number").textContent = score;
  document.getElementById("score-label").textContent = `/ ${questions.length} 問正解`;
  document.getElementById("score-message").textContent = getScoreMessage(score, questions.length);
  showScreen(resultScreen);
}

function showScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.add("hidden"));
  target.classList.remove("hidden");
}
