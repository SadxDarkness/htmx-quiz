const { getUserIdFromRequest } = require('../utils/auth');

const authMiddleware = (req, res, next) => {
  const userId = getUserIdFromRequest(req);

  if (!userId) {
    return res.status(401).render('partials/auth-window');
  }

  req.userId = userId;
  next();
};

module.exports = authMiddleware;