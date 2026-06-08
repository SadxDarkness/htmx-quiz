const windowService = require('../services/window.service');

const getTaskbarLocals = () => {
  const windows = windowService.getAllWindows();
  const visible = windows.filter((window) => !window.isMinimized);
  const activeId = visible.length ? visible[visible.length - 1].id : null;

  return { windows, activeId };
};

const appendTaskbarOob = (res, mainHtml) =>
  new Promise((resolve, reject) => {
    res.render('partials/taskbar-windows', getTaskbarLocals(), (err, taskbarHtml) => {
      if (err) {
        reject(err);
        return;
      }

      const oob = `<div id="taskbar-windows" hx-swap-oob="innerHTML">${taskbarHtml}</div>`;
      res.send(`${mainHtml}${oob}`);
      resolve();
    });
  });

const renderWindowResponse = (res, window) =>
  new Promise((resolve, reject) => {
    res.render('partials/window-shell', { window }, (err, html) => {
      if (err) {
        reject(err);
        return;
      }

      appendTaskbarOob(res, html).then(resolve).catch(reject);
    });
  });

const renderTaskbarOnly = (res) => appendTaskbarOob(res, '');

module.exports = {
  getTaskbarLocals,
  renderWindowResponse,
  renderTaskbarOnly,
};
