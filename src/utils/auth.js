const { PrismaClient } = require('@prisma/client');
const { verifyJWT } = require('./jwt');

const prisma = new PrismaClient();

const getUserIdFromRequest = (req) => {
  const token = req.cookies?.token;

  if (!token) {
    return null;
  }

  try {
    const decoded = verifyJWT(token);
    return decoded.userId ?? null;
  } catch {
    return null;
  }
};

const getUserFromRequest = async (req) => {
  const userId = getUserIdFromRequest(req);

  if (!userId) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, createdAt: true },
  });
};

module.exports = {
  getUserIdFromRequest,
  getUserFromRequest,
};
