const QUIZ_BACK = {
  backHref: '/quiz/folder',
  backLabel: '← К списку квизов',
};

const renderError = (res, { error, status = 200, backHref, backLabel }) => {
  return res.status(status).render('partials/shell-error', {
    error,
    backHref,
    backLabel,
  });
};

const renderQuizError = (res, error, status = 200) => {
  return renderError(res, { error, status, ...QUIZ_BACK });
};

module.exports = {
  QUIZ_BACK,
  renderError,
  renderQuizError,
};
