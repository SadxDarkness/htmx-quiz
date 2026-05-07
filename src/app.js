require('dotenv').config();

const express = require('express');
const app = express();

const path = require('path');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/auth.routes');
const windowRouter = require('./routes/window.routes');

const windowService = require('./services/window.service');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/images', express.static(path.join(__dirname, '../public/images')));

windowService.registerWindowType('auth', {
  title: 'Authorization',
  width: 360,
  height: 400,
  template: 'partials/auth-window'
});

windowService.registerWindowType('quiz', {
  title: 'Quiz',
  width: 500,
  height: 400,
  template: 'partials/quiz-window'
});

app.use('/auth', authRouter);
app.use('/window', windowRouter);

app.get('/partials/:name', (req, res) => {
  const { name } = req.params;
  res.render(`partials/${name}`);
});

app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  if (req.headers['hx-request']) {
    return res.status(500).render('partials/auth-error', {
      error: 'Временная ошибка сервера. Попробуйте позже.'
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