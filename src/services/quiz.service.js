const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getAllQuizzes = () => {
  return prisma.quiz.findMany({
    orderBy: { title: 'asc' },
    include: {
      _count: { select: { questions: true } },
    },
  });
};

const getQuizBySlug = (slug) => {
  return prisma.quiz.findUnique({
    where: { slug },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: { options: { orderBy: { id: 'asc' } } },
      },
    },
  });
};

const getOptionById = (optionId) => {
  return prisma.option.findUnique({
    where: { id: optionId },
  });
};

const getQuizSessionLocals = async (slug) => {
  if (!slug) {
    return { ok: false, error: 'Не указан квиз' };
  }

  const quiz = await getQuizBySlug(slug);

  if (!quiz || quiz.questions.length === 0) {
    return { ok: false, error: 'Квиз не найден или в нём нет вопросов' };
  }

  return {
    ok: true,
    title: quiz.title,
    locals: {
      quiz,
      question: quiz.questions[0],
      questionIndex: 0,
      score: 0,
      total: quiz.questions.length,
    },
  };
};

module.exports = {
  getAllQuizzes,
  getQuizBySlug,
  getOptionById,
  getQuizSessionLocals,
};
