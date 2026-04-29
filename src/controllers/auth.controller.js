const express = require("express");
const authService = require('../services/auth.service');
const createJWT = require('../services/auth.service')

const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).render('partials/auth-error', {
      error: 'Email и пароль обязательны'
    });
  }

  try {
    const user = await authService.register(email, password);

    return res.status(201).render('partials/auth-success', {
      message: 'Регистрация успешна',
    });

  } catch (error) {
    return res.status(400).render('partials/auth-error', {
      error: error.message || 'Ошибка регистрации'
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
    const { user, token } = await authService.login(email, password);

    res.cookie('token', token, {
      httpOnly: true,
      // secure: true (в проде)
    });

    return res.status(200).render('partials/auth-success', {
      message: 'Вход выполнен'
    });

  } catch (error) {
    return res.status(400).render('partials/auth-error', {
      error: error.message || 'Ошибка входа'
    });
  }
};

module.exports = {
  register,
  login
};