const quizService = require('../services/quiz.service');
const profileService = require('../services/profile.service');
const { getUserIdFromRequest } = require('../utils/auth');
const { renderQuizError } = require('../utils/htmx-response');

const renderFolder = async (req, res) => {
  const quizzes = await quizService.getAllQuizzes();
  return res.status(200).render('partials/quizzes-folder', { quizzes });
};

const startQuiz = async (req, res) => {
  const session = await quizService.getQuizSessionLocals(req.params.slug);

  if (!session.ok) {
    return renderQuizError(res, session.error);
  }

  return res.status(200).render('partials/quiz-play', session.locals);
};

const submitAnswer = async (req, res) => {
  const { slug } = req.params;
  const { optionId, questionIndex, score } = req.body;

  const quiz = await quizService.getQuizBySlug(slug);

  if (!quiz || quiz.questions.length === 0) {
    return renderQuizError(res, 'Квиз не найден');
  }

  const qIndex = Number.parseInt(questionIndex, 10);
  const currentScore = Number.parseInt(score, 10) || 0;
  const selectedOptionId = Number.parseInt(optionId, 10);

  if (
    Number.isNaN(qIndex) ||
    qIndex < 0 ||
    qIndex >= quiz.questions.length ||
    Number.isNaN(selectedOptionId)
  ) {
    return renderQuizError(res, 'Некорректные данные ответа');
  }

  const question = quiz.questions[qIndex];
  const option = await quizService.getOptionById(selectedOptionId);
  const isCorrect =
    option?.isCorrect === true && option.questionId === question.id;
  const newScore = currentScore + (isCorrect ? 1 : 0);

  if (qIndex >= quiz.questions.length - 1) {
    const userId = getUserIdFromRequest(req);
    const total = quiz.questions.length;

    if (userId) {
      await profileService.saveQuizAttempt(userId, quiz.id, newScore, total);
    }

    return res.status(200).render('partials/quiz-result', {
      quiz,
      score: newScore,
      total,
      saved: Boolean(userId),
    });
  }

  return res.status(200).render('partials/quiz-play', {
    quiz,
    question: quiz.questions[qIndex + 1],
    questionIndex: qIndex + 1,
    score: newScore,
    total: quiz.questions.length,
  });
};

module.exports = {
  renderFolder,
  startQuiz,
  submitAnswer,
};
