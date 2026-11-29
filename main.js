//Change Mode

let modeButtons = document.querySelectorAll('.mode-btn');
let savedMode = localStorage.getItem('mode');

if (savedMode == 'light-mode') {
  document.body.classList.add('light-mode');
  modeButtons.forEach((btn) => {
    btn.textContent = '🌙';
  });
} else {
  modeButtons.forEach((btn) => {
    btn.textContent = '☀️';
  });
}

modeButtons.forEach((btn) => {
  btn.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
      localStorage.setItem('mode', 'light-mode');

      modeButtons.forEach((btn) => {
        btn.textContent = '🌙';
      });
    } else {
      localStorage.setItem('mode', 'dark-mode');

      modeButtons.forEach((btn) => {
        btn.textContent = '☀️';
      });
    }
  });
});

// Custom Alerts
function showAlert(title, text, icon = 'info') {
  Swal.fire({
    title: title,
    text: text,
    icon: icon,
    confirmButtonText: 'حسناً',
    confirmButtonColor: '#FF7A59',
    background: document.body.classList.contains('light-mode')
      ? '#FFFFFF'
      : '#171A21',
    color: document.body.classList.contains('light-mode')
      ? '#15171C'
      : '#F2F3F5',
    customClass: {
      popup: 'quiz-alert',
    },
  });
}

let inputLength = document.getElementById('input-length');
let inputValue = document.getElementById('input-name');

inputValue.addEventListener('input', function () {
  inputLength.textContent = `${inputValue.value.trim().length}/20`;
});

// Link Login Screen to Main Screen

let loginScreen = document.getElementById('login-screen');
let mainScreen = document.getElementById('main-screen');
let quizScreen = document.getElementById('quiz-screen');
let resultScreen = document.getElementById('result-screen');
let reviewScreen = document.getElementById('review-screen');

let guest_btn = document.getElementById('guest-btn');

let user_name = document.getElementById('user-name');
let first_letter = document.getElementById('first-letter');

let User = '';
let high_score = 0;
let try_number = 0;

let guest_high_score = 0;
let guest_try_number = 0;

let isGuest = false;

guest_btn.addEventListener('click', function () {
  user_name.textContent = 'ضيف';
  first_letter.textContent = 'ض';
  loginScreen.style.display = 'none';
  mainScreen.style.display = 'block';

  isGuest = true;
  guest_high_score = Number(sessionStorage.getItem('guest_score')) || 0;
  guest_try_number = Number(sessionStorage.getItem('guest_number')) || 0;
  high_result.textContent = guest_high_score;
  try_num.textContent = guest_try_number;
});

let login_input = document.getElementsByClassName('login-input')[0];

login_input.addEventListener('submit', function (event) {
  event.preventDefault();
  if (
    inputValue.value.trim().length > 20 ||
    inputValue.value.trim().length < 2
  ) {
    showAlert(
      'اسم غير صالح',
      'الاسم يجب أن يتكون من 2 إلى 20 حرفًا.',
      'warning',
    );
  } else {
    user_name.textContent = inputValue.value.trim();
    first_letter.textContent = inputValue.value.trim().charAt(0);

    loginScreen.style.display = 'none';
    mainScreen.style.display = 'block';

    isGuest = false;
    localStorage.setItem('user_name', inputValue.value.trim());
    User = inputValue.value.trim();
    high_score = Number(localStorage.getItem(`${User}_score`)) || 0;
    try_number = Number(localStorage.getItem(`${User}_number`)) || 0;
    high_result.textContent = high_score;
    try_num.textContent = try_number;
  }
});

let quiz_form = document.getElementById('quiz-form');
let question_category = document.getElementsByClassName('question-category')[0];
let question_level = document.getElementsByClassName('question-level')[0];

let selectedQuestions;
let currentQuestionIndex = 0;

quiz_form.addEventListener('submit', function (event) {
  event.preventDefault();

  let selectedLevel = document.querySelector('input[name="level"]:checked');
  let selectedSection = document.querySelector('input[name="section"]:checked');

  if (!selectedLevel || !selectedSection) {
    showAlert('اختيار مطلوب', 'من فضلك اختر المستوى والقسم أولاً.', 'warning');
    return;
  }

  question_level.textContent = selectedLevel.value;
  question_category.textContent = selectedSection.value;

  let quiz_level = selectedLevel.value;
  let quiz_section = selectedSection.value;

  mainScreen.style.display = 'none';
  quizScreen.style.display = 'block';

  selectedQuestions = questions[quiz_section][quiz_level];

  currentQuestionIndex = 0;
  totalTimer = 0;
  NumberOfCorrectAnswers = 0;
  userAnswers = [];
  showQuestion(selectedQuestions, currentQuestionIndex);
});

let question_text = document.getElementById('question-text');
let answers = document.querySelectorAll('.answer-text');
let answer_btn = document.getElementsByClassName('answer-btn')[0];
let next_btn = document.getElementsByClassName('next-btn')[0];
let question_number = document.getElementById('question-number');

let previous_question = document.getElementsByClassName('previous-quiz')[0];

function showQuestion(questions, index) {
  showTimer();
  question_text.textContent = questions[index].q;

  answers.forEach((answer, i) => {
    answer.textContent = questions[index].options[i];
  });

  question_number.textContent = currentQuestionIndex + 1;

  // Reset old answers
  let answerInputs = document.querySelectorAll('input[name="answer"]');

  answerInputs.forEach((input) => {
    input.checked = false;
    input.disabled = false;

    input.parentElement.classList.remove('correct', 'wrong');

    input.nextElementSibling.style.display = '';
  });
}

//Number of correct Answers
let NumberOfCorrectAnswers = 0;
let userAnswers = [];

//time
let totalTimer = 0;
let timer;

function showTimer() {
  clearInterval(timer);

  let time = 30;
  let quiz_timer = document.getElementById('quiz-timer');
  quiz_timer.textContent = `00:${String(time).padStart(2, '0')}`;

  timer = setInterval(function () {
    time--;
    totalTimer++;
    quiz_timer.textContent = `00:${String(time).padStart(2, '0')}`;

    if (time === 0) {
      clearInterval(timer);
      let correctAnswer = selectedQuestions[currentQuestionIndex].answer;
      let correctAnswerElement = document.querySelector(
        `input[value="${correctAnswer}"]`,
      );

      correctAnswerElement.parentElement.classList.add('correct');
      correctAnswerElement.nextElementSibling.style.display = 'none';

      let answerInputs = document.querySelectorAll('input[name="answer"]');

      answerInputs.forEach((input) => {
        input.disabled = true;
      });

      answer_btn.style.display = 'none';
      next_btn.style.display = 'block';

      userAnswers.push({
        questionIndex: currentQuestionIndex,
        userAnswer: 'الوقت انتهي',
        correctAnswer: selectedQuestions[currentQuestionIndex].answer,
      });
    }
  }, 1000);
}

answer_btn.addEventListener('click', function (event) {
  event.preventDefault();

  let quiz_answer = document.querySelector('input[name="answer"]:checked');
  if (quiz_answer) {
    clearInterval(timer);
    userAnswers.push({
      questionIndex: currentQuestionIndex,
      userAnswer: Number(quiz_answer.value),
      correctAnswer: selectedQuestions[currentQuestionIndex].answer,
    });

    if (
      Number(quiz_answer.value) ==
      selectedQuestions[currentQuestionIndex].answer
    ) {
      NumberOfCorrectAnswers++;
      quiz_answer.parentElement.classList.add('correct');
      quiz_answer.nextElementSibling.style.display = 'none';
    } else {
      quiz_answer.parentElement.classList.add('wrong');
      quiz_answer.nextElementSibling.style.display = 'none';
      let correctAnswerElement = document.querySelector(
        `input[value="${selectedQuestions[currentQuestionIndex].answer}"]`,
      );
      correctAnswerElement.parentElement.classList.add('correct');
      correctAnswerElement.nextElementSibling.style.display = 'none';
    }
  } else {
    showAlert(
      'لم تختر إجابة!',
      'من فضلك اختر إجابة قبل الانتقال للسؤال التالي.',
      'info',
    );
    return;
  }
  let answerInputs = document.querySelectorAll('input[name="answer"]');
  answerInputs.forEach((answer) => (answer.disabled = true));

  nextQueestion();
});

function nextQueestion() {
  answer_btn.style.display = 'none';
  next_btn.style.display = 'block';
}

let quiz_progress_steps = document.querySelectorAll('.quiz-progress-step');

next_btn.addEventListener('click', function (event) {
  event.preventDefault();

  if (currentQuestionIndex === selectedQuestions.length - 1) {
    showResultScreen();
    return;
  }

  currentQuestionIndex++;
  quiz_progress_steps[currentQuestionIndex].classList.add('active');

  showQuestion(selectedQuestions, currentQuestionIndex);

  answer_btn.style.display = 'block';
  next_btn.style.display = 'none';
});
let previous_main_quiz = document.querySelectorAll('.previous-main-quiz');

previous_main_quiz.forEach((btn) => {
  btn.addEventListener('click', function () {
    Swal.fire({
      title: 'العودة للرئيسية؟',
      text: 'هل تريد مغادرة الاختبار والعودة للصفحة الرئيسية؟',
      icon: 'warning',

      showCancelButton: true,

      confirmButtonText: 'نعم، ارجع',
      cancelButtonText: 'إلغاء',

      confirmButtonColor: '#FF7A59',
      cancelButtonColor: '#2C3243',

      reverseButtons: true,
      background: document.body.classList.contains('light-mode')
        ? '#FFFFFF'
        : '#171A21',
      color: document.body.classList.contains('light-mode')
        ? '#15171C'
        : '#F2F3F5',
    }).then((result) => {
      if (result.isConfirmed) {
        currentQuestionIndex = 0;
        NumberOfCorrectAnswers = 0;
        userAnswers = [];
        clearInterval(timer);
        totalTimer = 0;

        quiz_progress();
        answer_btn.style.display = 'block';
        next_btn.style.display = 'none';

        quizScreen.style.display = 'none';
        reviewScreen.style.display = 'none';
        mainScreen.style.display = 'block';
      }
    });
  });
});

// Result Screen

let score_number = document.getElementsByClassName('score-number')[0];
let score_percent = document.getElementsByClassName('score-percent')[0];
let correct_num = document.getElementsByClassName('correct_num')[0];
let wrong_num = document.getElementsByClassName('wrong_num')[0];
let result_message = document.getElementsByClassName('result-message')[0];

let restart_quiz_btn = document.getElementsByClassName('restart-quiz-btn')[0];
let back_home_btn = document.getElementsByClassName('back-home-btn')[0];
let stat_value = document.querySelector('.time-card .stat-value');

function showResultScreen() {
  clearInterval(timer);

  quizScreen.style.display = 'none';
  resultScreen.style.display = 'block';

  score_percent.textContent = `${(NumberOfCorrectAnswers / selectedQuestions.length) * 100}%`;
  score_number.textContent = NumberOfCorrectAnswers;
  correct_num.textContent = NumberOfCorrectAnswers;
  wrong_num.textContent = selectedQuestions.length - NumberOfCorrectAnswers;

  if (NumberOfCorrectAnswers === selectedQuestions.length) {
    result_message.textContent = 'درجة كاملة!';
  } else if (NumberOfCorrectAnswers >= 7) {
    result_message.textContent = 'شغل عالي!';
  } else if (NumberOfCorrectAnswers >= 4) {
    result_message.textContent = 'كويس، بس تقدر أحسن';
  } else {
    result_message.textContent = 'ابدأ من الأول';
  }

  let Minutes = Math.floor(totalTimer / 60);
  let seconds = totalTimer % 60;

  stat_value.textContent = `${String(Minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  let circle = document.querySelector('.score-circle');

  let percent = Math.round(
    (NumberOfCorrectAnswers / selectedQuestions.length) * 100,
  );

  circle.style.setProperty('--p', 0);
  circle.getBoundingClientRect();
  circle.style.setProperty('--p', percent);

  if (isGuest) {
    // Guest High Score
    if (NumberOfCorrectAnswers > guest_high_score) {
      guest_high_score = NumberOfCorrectAnswers;
      sessionStorage.setItem('guest_score', guest_high_score);
    }

    high_result.textContent = guest_high_score;

    // Guest Attempts
    guest_try_number++;
    sessionStorage.setItem('guest_number', guest_try_number);
    try_num.textContent = guest_try_number;
  } else {
    // User High Score
    if (NumberOfCorrectAnswers > high_score) {
      high_score = NumberOfCorrectAnswers;
      localStorage.setItem(`${User}_score`, high_score);
    }

    high_result.textContent = high_score;

    // User Attempts
    try_number++;
    localStorage.setItem(`${User}_number`, try_number);
    try_num.textContent = try_number;
  }
}

restart_quiz_btn.addEventListener('click', function () {
  currentQuestionIndex = 0;
  NumberOfCorrectAnswers = 0;
  userAnswers = [];
  totalTimer = 0;
  resultScreen.style.display = 'none';
  quizScreen.style.display = 'block';
  quiz_progress();
  showQuestion(selectedQuestions, currentQuestionIndex);
  answer_btn.style.display = 'block';
  next_btn.style.display = 'none';
});

back_home_btn.addEventListener('click', function () {
  currentQuestionIndex = 0;
  NumberOfCorrectAnswers = 0;
  userAnswers = [];
  totalTimer = 0;
  clearInterval(timer);
  quiz_progress();
  resultScreen.style.display = 'none';
  mainScreen.style.display = 'block';
  answer_btn.style.display = 'block';
  next_btn.style.display = 'none';
});

// Review Screen

let review_answers_btn =
  document.getElementsByClassName('review-answers-btn')[0];

let wrong_num2 = document.getElementsByClassName('wrong_num')[1];
let correct_num2 = document.getElementsByClassName('correct_num')[1];
let result_btn = document.getElementsByClassName('result-btn')[0];

review_answers_btn.addEventListener('click', function () {
  showReviewAnswers();

  reviewScreen.style.display = 'block';
  resultScreen.style.display = 'none';

  wrong_num2.textContent = wrong_num.textContent;
  correct_num2.textContent = correct_num.textContent;
});

result_btn.addEventListener('click', function () {
  reviewScreen.style.display = 'none';
  resultScreen.style.display = 'block';
});

let review_question_content = document.querySelectorAll(
  '.review-question-content',
);
let review_question_text = document.querySelectorAll('.review-question-text');
let review_user_answer = document.querySelectorAll('.review-user-answer');
let review_correct_answer = document.querySelectorAll('.review-correct-answer');

function showReviewAnswers() {
  review_question_content.forEach((content, index) => {
    let answer = userAnswers[index];
    let question = selectedQuestions[answer.questionIndex];

    review_question_text[index].textContent = `${index + 1}: ${question.q}`;

    // تنظيف أي تنسيق قديم
    review_user_answer[index].classList.remove('correct-ans', 'wrong-ans');
    review_correct_answer[index].classList.remove('correct-ans');

    review_question_content[index].parentElement.classList.remove(
      '_correct_',
      '_wrong_',
    );

    review_correct_answer[index].textContent = '';

    if (answer.correctAnswer == answer.userAnswer) {
      review_user_answer[index].textContent =
        `إجابتك: ${question.options[answer.userAnswer]}`;

      review_user_answer[index].classList.add('correct-ans');
      review_question_content[index].parentElement.classList.add('_correct_');
    } else {
      if (answer.userAnswer === 'الوقت انتهي') {
        review_user_answer[index].textContent = 'لم تتم الإجابة: انتهى الوقت';
      } else {
        review_user_answer[index].textContent =
          `إجابتك: ${question.options[answer.userAnswer]}`;
      }

      review_user_answer[index].classList.add('wrong-ans');

      review_correct_answer[index].textContent =
        `الصح: ${question.options[answer.correctAnswer]}`;

      review_correct_answer[index].classList.add('correct-ans');

      review_question_content[index].parentElement.classList.add('_wrong_');
    }
  });
}

let filter_buttons = document.querySelectorAll('.filter-button');
filter_buttons.forEach((button) => {
  button.addEventListener('click', function () {
    filter_buttons.forEach((button) => {
      button.classList.remove('active');
    });
    button.classList.add('active');
  });
});

let review_correct_answer_btn = document.getElementsByClassName(
  'review-correct-answer_btn',
)[0];
let review_wrong_answer_btn = document.getElementsByClassName(
  'review-wrong-answer_btn',
)[0];
let review_total_answer_btn = document.getElementsByClassName(
  'review-total-answer_btn',
)[0];

review_total_answer_btn.addEventListener('click', function () {
  review_question_content.forEach((review) => {
    review.parentElement.style.display = 'block';
  });
});

review_correct_answer_btn.addEventListener('click', function () {
  review_question_content.forEach((review) => {
    if (review.parentElement.classList.contains('_wrong_')) {
      review.parentElement.style.display = 'none';
    } else review.parentElement.style.display = 'block';
  });
});

review_wrong_answer_btn.addEventListener('click', function () {
  review_question_content.forEach((review) => {
    if (review.parentElement.classList.contains('_correct_')) {
      review.parentElement.style.display = 'none';
    } else review.parentElement.style.display = 'block';
  });
});

function quiz_progress() {
  quiz_progress_steps.forEach((step, index) => {
    if (index !== 0) {
      step.classList.remove('active');
    }
  });
}
