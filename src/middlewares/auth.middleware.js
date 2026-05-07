const { verifyJWT } = require('../utils/jwt');

const authMiddleware = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).render('partials/auth-window');
  }

  try {
    const decoded = verifyJWT(token);

    if (!decoded.userId) {
      throw new Error();
    }

    req.userId = decoded.userId;

    next();

  } catch (error) {
    return res.status(401).render('partials/auth-window');
  }
};

module.exports = authMiddleware;