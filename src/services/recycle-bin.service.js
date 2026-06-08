const recycleBinData = require('../data/recycle-bin.data');

const getFolderView = (path) => {
  const folder = recycleBinData.getFolder(path);

  if (!folder) {
    return { ok: false, error: 'Папка не найдена' };
  }

  return { ok: true, folder };
};

const openItem = (itemId) => {
  const item = recycleBinData.findItem(itemId);

  if (!item) {
    return { ok: false, error: 'Файл не найден' };
  }

  if (item.type === 'folder') {
    return { ok: true, action: 'folder', path: `/${item.id}` };
  }

  if (item.kind === 'redirect') {
    return { ok: true, action: 'redirect', url: item.url };
  }

  if (item.kind === 'error') {
    return {
      ok: true,
      action: 'error',
      title: item.title,
      message: item.message,
    };
  }

  return {
    ok: true,
    action: 'preview',
    item,
  };
};

module.exports = {
  getFolderView,
  openItem,
};
