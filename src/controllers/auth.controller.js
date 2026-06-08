const authService = require('../services/auth.service');
const profileService = require('../services/profile.service');

const renderProfileStats = async (res, user, status = 200) => {
  const stats = await profileService.getUserStats(user.id);

  return res.status(status).render('partials/profile-stats', { user, stats });
};

const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).render('partials/auth-window', {
      error: 'Email и пароль обязательны',
    });
  }

  try {
    await authService.register(email, password);
    const { token, user } = await authService.login(email, password);

    res.cookie('token', token, { httpOnly: true });

    return renderProfileStats(res, user, 201);
  } catch (error) {
    console.error('Register error:', error.message);

    if (error.message === 'Пользователь уже существует') {
      return res.status(400).render('partials/auth-window', {
        error: error.message,
      });
    }

    return res.status(400).render('partials/auth-window', {
      error: 'Не удалось зарегистрировать. Попробуйте позже.',
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).render('partials/auth-window', {
      error: 'Email и пароль обязательны',
    });
  }

  try {
    const { token, user } = await authService.login(email, password);

    res.cookie('token', token, { httpOnly: true });

    return renderProfileStats(res, user);
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(400).render('partials/auth-window', {
      error: 'Неверный email или пароль',
    });
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  return res.status(200).render('partials/auth-window');
};

module.exports = {
  register,
  login,
  logout,
};