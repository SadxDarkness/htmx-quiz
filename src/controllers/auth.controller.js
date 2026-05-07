const authService = require('../services/auth.service');


const getAuthWindow = (req, res) => {
  res.render('partials/auth-window');
};

const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).render('partials/auth-error', {
      error: 'Email и пароль обязательны'
    });
  }

  try {
    await authService.register(email, password);

    return res.status(201).render('partials/auth-success', {
      message: 'Регистрация успешна',
    });

  } catch (error) {
    console.error('Register error:', error.message);
    return res.status(400).render('partials/auth-error', {
      error: 'Не удалось зарегистрировать. Попробуйте позже.'
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).render('partials/auth-error', {
      error: 'Email и пароль обязательны'
    });
  }

  try {
    const { token } = await authService.login(email, password);

    res.cookie('token', token, {
      httpOnly: true,
    });

    return res.status(200).render('partials/auth-success', {
      message: 'Вход выполнен'
    });

  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(200).render('partials/auth-error', {
      error: 'Неверный email или пароль'
    });
  }
};

module.exports = {
  register,
  login,
  getAuthWindow
};