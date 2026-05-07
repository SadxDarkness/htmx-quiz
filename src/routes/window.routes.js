const express = require('express');
const router = express.Router();

const windowService = require('../services/window.service');

router.post('/open/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const options = req.body || {};

    const typeConfig = windowService.getWindowType(type);
    if (!typeConfig) {
      throw new Error(`Window type "${type}" not registered`);
    }

    res.render(typeConfig.template, { ...options }, (err, content) => {
      if (err) throw err;

      windowService.openWindow(type, {
        ...options,
        _content: content
      }).then(window => {
        return res.render('partials/window-shell', { window });
      });
    });
  } catch (error) {
    return res.status(400).send(`Error: ${error.message}`);
  }
});

router.post('/close/:id', (req, res) => {
  const { id } = req.params;

  windowService.closeWindow(id);

  return res.send('');
});

router.post('/focus/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.focusWindow(id);

  if (!window) {
    return res.status(404).send('Window not found');
  }

  return res.render('partials/window-shell', { window });
});

router.post('/minimize/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.minimizeWindow(id);

  if (!window) {
    return res.status(404).send('Window not found');
  }

  return res.render('partials/window-shell', { window });
});

router.post('/maximize/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.maximizeWindow(id);

  if (!window) {
    return res.status(404).send('Window not found');
  }

  return res.render('partials/window-shell', { window });
});

router.post('/restore/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.restoreWindow(id);

  if (!window) {
    return res.status(404).send('Window not found');
  }

  return res.render('partials/window-shell', { window });
});

router.get('/state', (req, res) => {
  const windows = windowService.getAllWindows();

  return res.json(windows);
});

module.exports = router;