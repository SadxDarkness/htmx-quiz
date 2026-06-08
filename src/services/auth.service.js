const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const { createJWT } = require('../utils/jwt');

const prisma = new PrismaClient();

const login = async (email, password) => {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error('"Неверный email или пароль"');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('"Неверный email или пароль"');
  }

  const token = createJWT(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
    },
    token,
  };
};

const register = async (email, password) => {
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error('Пользователь уже существует');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword
    }
  });

  return user;
};

module.exports = {
  login,
  register
};