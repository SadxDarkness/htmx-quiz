const recycleBinService = require('../services/recycle-bin.service');
const { renderErrorDialog } = require('../utils/error-dialog');

const renderFolder = (req, res) => {
  const result = recycleBinService.getFolderView(req.query.path);

  if (!result.ok) {
    return res.status(404).render('partials/shell-error', {
      error: result.error,
      backHref: '/recycle-bin/browse',
      backLabel: '← В корзину',
    });
  }

  return res.render('partials/recycle-bin', { folder: result.folder });
};

const openItem = (req, res) => {
  const result = recycleBinService.openItem(req.query.id);

  if (!result.ok) {
    return res.status(404).render('partials/shell-error', {
      error: result.error,
      backHref: '/recycle-bin/browse',
      backLabel: '← В корзину',
    });
  }

  if (result.action === 'redirect') {
    if (req.headers['hx-request']) {
      res.set('HX-Redirect', result.url);
      return res.status(200).send('');
    }

    return res.redirect(result.url);
  }

  if (result.action === 'error') {
    return renderErrorDialog(res, result.message, result.title);
  }

  if (result.action === 'folder') {
    const folderResult = recycleBinService.getFolderView(result.path);

    if (!folderResult.ok) {
      return res.status(404).render('partials/shell-error', {
        error: folderResult.error,
        backHref: '/recycle-bin/browse',
        backLabel: '← В корзину',
      });
    }

    return res.render('partials/recycle-bin', { folder: folderResult.folder });
  }

  return res.render('partials/recycle-bin-file', {
    item: result.item,
    folderPath: req.query.path || '/',
  });
};

module.exports = {
  renderFolder,
  openItem,
};
