const profileService = require('../services/profile.service');
const { getUserFromRequest } = require('../utils/auth');

const getProfileLocals = async (req) => {
  const user = await getUserFromRequest(req);

  if (!user) {
    return { template: 'partials/auth-window', locals: {} };
  }

  const stats = await profileService.getUserStats(user.id);

  return {
    template: 'partials/profile-stats',
    locals: { user, stats },
  };
};

const renderProfile = async (req, res) => {
  const { template, locals } = await getProfileLocals(req);
  return res.render(template, locals);
};

module.exports = {
  getProfileLocals,
  renderProfile,
};
