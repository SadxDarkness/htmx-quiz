const windowService = require('../services/window.service');
const { generateWindowId } = require('./window.utils');
const { renderWindowResponse } = require('./taskbar-response');

const renderErrorDialog = (res, message, title = 'Ошибка') => {
  const type = 'error-dialog';
  const windowId = generateWindowId(type);

  return res.render(
    'partials/error-dialog',
    { message, windowId },
    (err, content) => {
      if (err) {
        return res.status(500).send('Ошибка сервера');
      }

      return windowService
        .openWindow(type, {
          id: windowId,
          _content: content,
          title,
          centered: true,
        })
        .then((window) => renderWindowResponse(res, window));
    },
  );
};

module.exports = {
  renderErrorDialog,
};
