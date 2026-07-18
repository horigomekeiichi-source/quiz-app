const quizData = [
  {
    question:
      "建設リサイクル法により分別解体等が義務付けられる建築物の解体工事は、床面積の合計がいくら以上の場合ですか?",
    choices: ["50平方メートル以上", "80平方メートル以上", "100平方メートル以上", "150平方メートル以上"],
    answer: 1,
  },
  {
    question:
      "建設業許可(土木工事業・建築工事業・とび土工工事業のいずれか)を持たずに解体工事業を営む場合、都道府県知事に対して行う必要がある手続きはどれですか?",
    choices: ["解体工事業の登録", "宅地建物取引業の免許取得", "産業廃棄物処分業の許可取得", "建築士事務所の登録"],
    answer: 0,
  },
  {
    question:
      "解体工事の着手前に、石綿(アスベスト)含有建材の有無を確認するために法令上義務付けられていることは何ですか?",
    choices: ["近隣住民への金銭補償", "事前調査の実施", "作業員家族への通知", "工事内容の無料公開イベント"],
    answer: 1,
  },
  {
    question:
      "解体工事で発生したコンクリートがらは、建設リサイクル法上どのように分類されますか?",
    choices: ["一般廃棄物", "特定建設資材廃棄物", "有価物のみ", "放射性廃棄物"],
    answer: 1,
  },
  {
    question:
      "解体工事現場で発生する騒音や振動について、特定建設作業に関する規制を定めている法律はどれですか?",
    choices: ["騒音規制法", "独占禁止法", "労働基準法", "道路交通法"],
    answer: 0,
  },
  {
    question:
      "解体工事に伴う粉じん対策として、一般的に用いられる措置はどれですか?",
    choices: ["散水の実施", "夜間の作業延長", "屋根の撤去のみ", "無断での搬出"],
    answer: 0,
  },
  {
    question:
      "建設工事において、発生した木材を再利用・再資源化するために適切な処理を行うことを求める法令の考え方は何ですか?",
    choices: ["資源有効利用", "景観保護", "消防法遵守", "労災保険加入"],
    answer: 0,
  },
  {
    question:
      "解体工事の安全管理で重要な役割を果たすものとして、最も適切なのはどれですか?",
    choices: ["作業員の健康診断", "現場管理計画の作成", "近隣住民へのあいさつ", "工事完了後の写真撮影"],
    answer: 1,
  },
  {
    question:
      "解体工事で発生する産業廃棄物を運搬する場合、通常必要となるものはどれですか?",
    choices: ["運搬業者の登録", "運搬に関する適切な記録", "市役所の印鑑", "工事費用の全額前払い"],
    answer: 1,
  },
  {
    question:
      "解体工事後に残る空き地や建物の所有権・利用権に関して、最も重要な確認事項はどれですか?",
    choices: ["周辺の道路幅員", "土地の所有関係", "近隣の電力会社", "天候予報"],
    answer: 1,
  },
];

let currentIndex = 0;
let score = 0;
let isAnswered = false;

const progressEl = document.getElementById("progress");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreTextEl = document.getElementById("score-text");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

function renderQuestion() {
  isAnswered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;

  const current = quizData[currentIndex];
  progressEl.textContent = `第${currentIndex + 1}問 / 全${quizData.length}問`;
  questionTextEl.textContent = current.question;

  choicesEl.innerHTML = "";
  current.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.textContent = choiceText;
    btn.className = "choice-btn";
    btn.addEventListener("click", () => selectAnswer(index, btn));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  if (isAnswered) return;
  isAnswered = true;

  const current = quizData[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-btn");
  buttons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === current.answer) {
    score++;
    selectedBtn.classList.add("correct");
    feedbackEl.textContent = "正解です!";
    feedbackEl.classList.add("correct");
  } else {
    selectedBtn.classList.add("incorrect");
    buttons[current.answer].classList.add("correct");
    feedbackEl.textContent = `不正解... 正解は「${current.choices[current.answer]}」です`;
    feedbackEl.classList.add("incorrect");
  }

  nextBtn.hidden = false;
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  scoreTextEl.textContent = `${quizData.length}問中 ${score}問正解しました!`;
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
}

function restartQuiz() {
  startQuiz();
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < quizData.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);
