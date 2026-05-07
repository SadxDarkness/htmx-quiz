const express = require('express');
const app = express();

const authRouter = require('./routes/auth.routes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const path = require('path');

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

app.use('/auth', authRouter);

app.get('/', (req, res) => {
  res.render('layout', {
    body: '<h1>Desktop</h1>'
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

const cookieParser = require('cookie-parser');
app.use(cookieParser());

module.exports = app;