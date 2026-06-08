const RICK_ROLL_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

const folders = {
  '/': {
    label: 'Корзина',
    items: [
      {
        id: 'deleted-memo.txt',
        name: 'deleted-memo.txt',
        type: 'file',
        kind: 'text',
        content:
          'Напоминание себе:\n\n- купить молоко\n- не открывать папку «секретно»\n- удалить это напоминание',
      },
      {
        id: 'fix-bug.sh',
        name: 'fix-bug.sh',
        type: 'file',
        kind: 'script',
        content:
          '#!/bin/bash\n# Скрипт починки всего\n\necho "Чиним..."\nsleep 2\necho "Готово. Ничего не изменилось."',
      },
      {
        id: 'todo.txt',
        name: 'todo.txt',
        type: 'file',
        kind: 'text',
        content: '1. Сдать отчёт\n2. Помыть кота\n3. ???\n4. PROFIT',
      },
      {
        id: 'cool-app.AppImage',
        name: 'cool-app.AppImage',
        type: 'file',
        kind: 'error',
        title: 'Cannot execute AppImage',
        message: 'Skill issue',
      },
      {
        id: 'secret',
        name: 'секретно',
        type: 'folder',
      },
    ],
  },
  '/secret': {
    label: 'секретно',
    parent: '/',
    items: [
      {
        id: 'secret/do-not-read',
        name: 'НЕ ЧИТАТЬ',
        type: 'file',
        kind: 'redirect',
        url: RICK_ROLL_URL,
      },
    ],
  },
};

const normalizePath = (path) => {
  if (!path || path === '/') {
    return '/';
  }

  return `/${path.replace(/^\/+/, '').replace(/\/+$/, '')}`;
};

const getFolder = (path) => {
  const normalized = normalizePath(path);
  const folder = folders[normalized];

  if (!folder) {
    return null;
  }

  return {
    path: normalized,
    label: folder.label,
    parent: folder.parent ?? null,
    items: folder.items,
  };
};

const findItem = (itemId) => {
  for (const folder of Object.values(folders)) {
    const item = folder.items.find((entry) => entry.id === itemId);

    if (item) {
      return item;
    }
  }

  return null;
};

module.exports = {
  getFolder,
  findItem,
};
