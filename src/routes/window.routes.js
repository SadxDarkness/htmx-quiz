const express = require('express');
const router = express.Router();

const windowService = require('../services/window.service');
const quizService = require('../services/quiz.service');
const recycleBinService = require('../services/recycle-bin.service');
const profileController = require('../controllers/profile.controller');
const { QUIZ_BACK } = require('../utils/htmx-response');
const { renderWindowResponse, renderTaskbarOnly } = require('../utils/taskbar-response');

const buildWindowContext = async (type, options, req) => {
  if (type === 'quizzes-folder') {
    return {
      template: 'partials/quizzes-folder',
      locals: { quizzes: await quizService.getAllQuizzes() },
      openOptions: { title: 'Квизы' },
    };
  }

  if (type === 'recycle-bin') {
    const result = recycleBinService.getFolderView('/');

    return {
      template: 'partials/recycle-bin',
      locals: { folder: result.folder },
      openOptions: { title: 'Корзина' },
    };
  }

  if (type === 'profile') {
    const { template, locals } = await profileController.getProfileLocals(req);

    return {
      template,
      locals,
      openOptions: { title: 'Профиль' },
    };
  }

  if (type === 'quiz-session') {
    const session = await quizService.getQuizSessionLocals(options.slug);

    if (!session.ok) {
      return {
        template: 'partials/shell-error',
        locals: { error: session.error, ...QUIZ_BACK },
        openOptions: { title: 'Ошибка' },
      };
    }

    return {
      template: 'partials/quiz-play',
      locals: session.locals,
      openOptions: { title: session.title },
    };
  }

  const typeConfig = windowService.getWindowType(type);
  if (!typeConfig) {
    throw new Error(`Тип окна «${type}» не зарегистрирован`);
  }

  return {
    template: typeConfig.template,
    locals: { ...options },
    openOptions: {},
  };
};

const renderOpenErrorWindow = (res, type, message) => {
  return res.render('partials/shell-error', { error: message }, (err, content) => {
    if (err) {
      return res.status(500).send('Ошибка сервера');
    }

    return windowService
      .openWindow(type, { _content: content, title: 'Ошибка' })
      .then((window) => renderWindowResponse(res, window));
  });
};

router.post('/open/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const options = req.body || {};

    const { template, locals, openOptions } = await buildWindowContext(type, options, req);

    res.render(template, locals, (err, content) => {
      if (err) throw err;

      windowService
        .openWindow(type, {
          ...options,
          ...openOptions,
          _content: content,
        })
        .then((window) => renderWindowResponse(res, window));
    });
  } catch (error) {
    return renderOpenErrorWindow(res, req.params.type, error.message);
  }
});

router.post('/close/:id', (req, res) => {
  const { id } = req.params;

  windowService.closeWindow(id);

  return renderTaskbarOnly(res);
});

router.post('/move/:id', (req, res) => {
  const { id } = req.params;
  const x = Number.parseInt(req.body.x, 10);
  const y = Number.parseInt(req.body.y, 10);

  if (Number.isNaN(x) || Number.isNaN(y)) {
    return res.status(400).send('Некорректная позиция окна');
  }

  const window = windowService.moveWindow(id, x, y);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  return res.status(204).send('');
});

router.post('/focus/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.focusWindow(id);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  return renderWindowResponse(res, window);
});

router.post('/minimize/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.minimizeWindow(id);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  return renderWindowResponse(res, window);
});

router.post('/maximize/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.maximizeWindow(id);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  return renderWindowResponse(res, window);
});

router.post('/restore/:id', (req, res) => {
  const { id } = req.params;

  const window = windowService.restoreWindow(id);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  return renderWindowResponse(res, window);
});

router.post('/taskbar/:id', (req, res) => {
  const { id } = req.params;
  const window = windowService.getWindow(id);

  if (!window) {
    return res.status(404).send('Окно не найдено');
  }

  const visible = windowService.getActiveWindows();
  const topWindow = visible[visible.length - 1];
  const isTop = topWindow?.id === id;

  if (window.isMinimized) {
    windowService.restoreWindow(id);
    windowService.focusWindow(id);
  } else if (isTop) {
    windowService.minimizeWindow(id);
  } else {
    windowService.focusWindow(id);
  }

  const updated = windowService.getWindow(id);

  return renderWindowResponse(res, updated);
});

router.get('/state', (req, res) => {
  const windows = windowService.getAllWindows();

  return res.json(windows);
});

module.exports = router;
