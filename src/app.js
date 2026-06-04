require('dotenv').config();

const express = require('express');
const app = express();

const path = require('path');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/auth.routes');
const windowRouter = require('./routes/window.routes');
const quizRouter = require('./routes/quiz.routes');

const windowService = require('./services/window.service');
const { renderError } = require('./utils/htmx-response');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/images', express.static(path.join(__dirname, '../public/images')));
app.use('/sounds', express.static(path.join(__dirname, '../public/sounds')));
app.use('/js', express.static(path.join(__dirname, '../public/js')));
app.use('/vendor/htmx', express.static(path.join(__dirname, '../node_modules/htmx.org/dist')));

windowService.registerWindowType('auth', {
  title: 'Authorization',
  width: 360,
  height: 400,
  template: 'partials/auth-window',
});

windowService.registerWindowType('settings', {
  title: 'Настройки',
  width: 380,
  height: 280,
  template: 'partials/settings-window',
});

windowService.registerWindowType('quizzes-folder', {
  title: 'Квизы',
  width: 780,
  height: 520,
  centered: true,
  template: 'partials/quizzes-folder',
});

windowService.registerWindowType('quiz-session', {
  title: 'Квиз',
  width: 520,
  height: 420,
  template: 'partials/quiz-play',
});

app.use('/auth', authRouter);
app.use('/window', windowRouter);
app.use('/quiz', quizRouter);

app.get('/partials/:name', (req, res) => {
  const { name } = req.params;
  res.render(`partials/${name}`);
});

app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  if (req.headers['hx-request']) {
    return renderError(res, {
      error: 'Временная ошибка сервера. Попробуйте позже.',
      status: 500,
    });
  }
  
  res.status(500).send('Something went wrong');
});

app.get('/', (req, res) => {
  res.render('layout');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;