const quizData = [
  {
    emoji: "🎗️",
    theme: "Campanha 2026",
    question: "Qual é o tema do Maio Amarelo 2026 no Brasil?",
    answers: [
      "Acelere com cuidado nas rodovias",
      "No trânsito, enxergar o outro é salvar vidas",
      "Dirigir é um direito individual absoluto",
      "Quanto mais rápido, melhor o deslocamento"
    ],
    correct: 1,
    explanation: "O tema de 2026 reforça empatia, atenção e responsabilidade com todas as pessoas que dividem as vias."
  },
  {
    emoji: "🚦",
    theme: "Objetivo",
    question: "Qual é o principal objetivo do Maio Amarelo?",
    answers: [
      "Criar um feriado nacional para motoristas",
      "Aumentar o limite de velocidade nas cidades",
      "Substituir a sinalização de trânsito por campanhas digitais",
      "Conscientizar a sociedade para reduzir mortos e feridos no trânsito"
    ],
    correct: 3,
    explanation: "O movimento coloca a segurança viária em pauta e incentiva atitudes que preservam vidas."
  },
  {
    emoji: "🇧🇷",
    theme: "Brasil",
    question: "Em que ano as campanhas do Maio Amarelo começaram no Brasil?",
    answers: ["1998", "2007", "2014", "2020"],
    correct: 2,
    explanation: "Segundo o Ministério dos Transportes, as campanhas do Maio Amarelo começaram no Brasil em 2014."
  },
  {
    emoji: "⚠️",
    theme: "Cor amarela",
    question: "Por que o amarelo combina com essa campanha?",
    answers: [
      "Porque significa pista liberada em qualquer situação",
      "Porque remete à atenção e advertência no trânsito",
      "Porque é a cor usada apenas em placas turísticas",
      "Porque indica que pedestres devem atravessar correndo"
    ],
    correct: 1,
    explanation: "O amarelo está ligado à ideia de alerta, cuidado e atenção, muito presente na sinalização viária."
  },
  {
    emoji: "🤝",
    theme: "Responsabilidade",
    question: "Quem tem responsabilidade por um trânsito mais seguro?",
    answers: [
      "Apenas quem dirige veículos grandes",
      "Somente agentes de fiscalização",
      "Motoristas, motociclistas, ciclistas, pedestres, passageiros e poder público",
      "Apenas pedestres em áreas urbanas"
    ],
    correct: 2,
    explanation: "A campanha defende responsabilidade compartilhada entre todos os usuários das vias e instituições públicas."
  },
  {
    emoji: "🚴",
    theme: "Empatia",
    question: "Qual atitude melhor representa “enxergar o outro” no trânsito?",
    answers: [
      "Buzinar para apressar quem está atravessando",
      "Ultrapassar sem sinalizar quando houver pressa",
      "Ignorar a distância segura em vias movimentadas",
      "Reduzir a velocidade e respeitar a vulnerabilidade de pedestres e ciclistas"
    ],
    correct: 3,
    explanation: "Enxergar o outro é reconhecer riscos, respeitar espaços e agir para que todos cheguem bem."
  },
  {
    emoji: "📚",
    theme: "Educação",
    question: "Por que educação e fiscalização aparecem juntas nas ações do Maio Amarelo?",
    answers: [
      "Porque tornam o uso do cinto opcional",
      "Porque ajudam a transformar comportamento e prevenir sinistros",
      "Porque eliminam a necessidade de sinalização",
      "Porque servem apenas para datas comemorativas"
    ],
    correct: 1,
    explanation: "Fontes oficiais destacam a combinação de educação, fiscalização e políticas públicas para salvar vidas."
  },
  {
    emoji: "🪖",
    theme: "Proteção",
    question: "Qual item é essencial para motociclistas reduzirem riscos graves?",
    answers: [
      "Fone de ouvido com volume alto",
      "Sandália aberta para sentir os pedais",
      "Capacete adequado e afivelado",
      "Celular na mão para consultar rotas"
    ],
    correct: 2,
    explanation: "O capacete bem usado é uma medida básica de proteção e reduz a gravidade de lesões."
  },
  {
    emoji: "🚶",
    theme: "Travessia",
    question: "Ao se aproximar de uma faixa de pedestres, a atitude mais segura é:",
    answers: [
      "Acelerar para passar antes da pessoa atravessar",
      "Parar sobre a faixa para enxergar melhor",
      "Usar a buzina para liberar o caminho",
      "Reduzir a velocidade, observar e dar preferência quando houver pedestre"
    ],
    correct: 3,
    explanation: "A faixa existe para proteger quem atravessa; aproximação cuidadosa reduz risco de atropelamento."
  },
  {
    emoji: "🏁",
    theme: "Compromisso",
    question: "Qual mensagem resume melhor o espírito do Maio Amarelo?",
    answers: [
      "A pressa justifica pequenas infrações",
      "No trânsito, cuidado e respeito precisam vir antes da pressa",
      "Cada pessoa deve pensar só no próprio trajeto",
      "Segurança viária depende apenas de novas obras"
    ],
    correct: 1,
    explanation: "O movimento reforça uma cultura de cuidado: respeitar regras, pessoas e limites salva vidas."
  }
];

const startButton = document.querySelector("#startButton");
const restartButton = document.querySelector("#restartButton");
const nextButton = document.querySelector("#nextButton");
const welcomeState = document.querySelector("#welcomeState");
const questionView = document.querySelector("#questionView");
const resultView = document.querySelector("#resultView");
const questionCounter = document.querySelector("#questionCounter");
const scorePill = document.querySelector("#scorePill");
const progressBar = document.querySelector("#progressBar");
const questionEmoji = document.querySelector("#questionEmoji");
const questionTheme = document.querySelector("#questionTheme");
const questionText = document.querySelector("#questionText");
const answersGrid = document.querySelector("#answersGrid");
const feedbackBox = document.querySelector("#feedbackBox");
const resultTitle = document.querySelector("#resultTitle");
const resultText = document.querySelector("#resultText");
const resultScore = document.querySelector("#resultScore");

let currentQuestion = 0;
let score = 0;
let hasAnswered = false;
let audioContext;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  return audioContext;
}

function playTone(type) {
  const context = getAudioContext();
  const now = context.currentTime;
  const notes = type === "correct" ? [523.25, 659.25, 783.99] : [196, 146.83];

  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type === "correct" ? "triangle" : "sawtooth";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.08);
    gain.gain.setValueAtTime(0.0001, now + index * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.18, now + index * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.16);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now + index * 0.08);
    oscillator.stop(now + index * 0.08 + 0.18);
  });
}

function updateProgress() {
  const percent = (currentQuestion / quizData.length) * 100;
  progressBar.style.width = `${percent}%`;
  progressBar.parentElement.setAttribute("aria-valuenow", String(Math.round(percent)));
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  hasAnswered = false;

  welcomeState.classList.add("d-none");
  resultView.classList.add("d-none");
  resultView.classList.remove("celebrate");
  questionView.classList.remove("d-none");
  scorePill.textContent = "⭐ 0 pontos";
  showQuestion();
}

function showQuestion() {
  hasAnswered = false;
  const item = quizData[currentQuestion];

  questionView.classList.remove("entering", "leaving");
  void questionView.offsetWidth;
  questionView.classList.add("entering");

  questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;
  questionEmoji.textContent = item.emoji;
  questionTheme.textContent = item.theme;
  questionText.textContent = item.question;
  answersGrid.innerHTML = "";
  feedbackBox.className = "feedback-box d-none";
  feedbackBox.textContent = "";
  nextButton.classList.add("d-none");
  nextButton.textContent = currentQuestion === quizData.length - 1 ? "Ver resultado 🏁" : "Próxima pergunta ➜";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => selectAnswer(button, index));
    answersGrid.appendChild(button);
  });

  updateProgress();
}

function selectAnswer(button, selectedIndex) {
  if (hasAnswered) {
    return;
  }

  hasAnswered = true;
  const item = quizData[currentQuestion];
  const isCorrect = selectedIndex === item.correct;
  const buttons = answersGrid.querySelectorAll(".answer-button");

  buttons.forEach((answerButton, index) => {
    answerButton.disabled = true;

    if (index === item.correct) {
      answerButton.classList.add("correct");
    }
  });

  if (isCorrect) {
    score += 1;
    scorePill.textContent = `⭐ ${score} ${score === 1 ? "ponto" : "pontos"}`;
    feedbackBox.textContent = `✅ Correto! ${item.explanation}`;
    feedbackBox.classList.add("good");
    playTone("correct");
  } else {
    button.classList.add("wrong");
    feedbackBox.textContent = `❌ Ainda não. ${item.explanation}`;
    feedbackBox.classList.add("bad");
    playTone("wrong");
  }

  feedbackBox.classList.remove("d-none");
  nextButton.classList.remove("d-none");
}

function goNext() {
  if (!hasAnswered) {
    return;
  }

  questionView.classList.remove("entering");
  questionView.classList.add("leaving");

  window.setTimeout(() => {
    currentQuestion += 1;

    if (currentQuestion >= quizData.length) {
      showResult();
      return;
    }

    showQuestion();
  }, 240);
}

function showResult() {
  const percent = Math.round((score / quizData.length) * 100);
  questionView.classList.add("d-none");
  resultView.classList.remove("d-none");
  progressBar.style.width = "100%";
  progressBar.parentElement.setAttribute("aria-valuenow", "100");
  questionCounter.textContent = "Quiz concluído";
  resultScore.textContent = `${score}/${quizData.length} acertos · ${percent}%`;

  if (score >= 8) {
    resultTitle.textContent = "Você está atento ao trânsito!";
    resultText.textContent = "Seu resultado mostra boa compreensão sobre cuidado, empatia e escolhas seguras nas vias.";
  } else if (score >= 5) {
    resultTitle.textContent = "Bom caminho, atenção redobrada!";
    resultText.textContent = "Você acertou pontos importantes. Rever as explicações ajuda a fortalecer atitudes seguras.";
  } else {
    resultTitle.textContent = "Hora de revisar a sinalização!";
    resultText.textContent = "O Maio Amarelo é um convite para aprender, mudar hábitos e proteger vidas todos os dias.";
  }

  window.setTimeout(() => {
    resultView.classList.add("celebrate");
    playTone(score >= 5 ? "correct" : "wrong");
  }, 120);
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goNext);
