const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const saveQuizAttempt = (userId, quizId, score, total) => {
  return prisma.quizAttempt.create({
    data: { userId, quizId, score, total },
  });
};

const getUserStats = async (userId) => {
  const attempts = await prisma.quizAttempt.findMany({
    where: { userId },
    include: {
      quiz: { select: { slug: true, title: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  const byQuiz = new Map();

  for (const attempt of attempts) {
    const percent = Math.round((attempt.score / attempt.total) * 100);
    const entry = byQuiz.get(attempt.quizId);

    if (!entry) {
      byQuiz.set(attempt.quizId, {
        slug: attempt.quiz.slug,
        title: attempt.quiz.title,
        bestScore: attempt.score,
        bestTotal: attempt.total,
        bestPercent: percent,
        attempts: 1,
        lastAttemptAt: attempt.createdAt,
      });
      continue;
    }

    entry.attempts += 1;

    if (percent > entry.bestPercent) {
      entry.bestScore = attempt.score;
      entry.bestTotal = attempt.total;
      entry.bestPercent = percent;
    }

    if (attempt.createdAt > entry.lastAttemptAt) {
      entry.lastAttemptAt = attempt.createdAt;
    }
  }

  const quizzes = [...byQuiz.values()].sort(
    (a, b) => new Date(b.lastAttemptAt) - new Date(a.lastAttemptAt),
  );

  return {
    quizzes,
    totalAttempts: attempts.length,
    completedCount: quizzes.length,
    avgPercent: quizzes.length
      ? Math.round(
          quizzes.reduce((sum, quiz) => sum + quiz.bestPercent, 0) / quizzes.length,
        )
      : 0,
  };
};

module.exports = {
  saveQuizAttempt,
  getUserStats,
};
