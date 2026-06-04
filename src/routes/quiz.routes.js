const express = require('express');
const router = express.Router();

const quizController = require('../controllers/quiz.controller');

router.get('/folder', quizController.renderFolder);
router.get('/play/:slug', quizController.startQuiz);
router.post('/play/:slug/answer', quizController.submitAnswer);

module.exports = router;
