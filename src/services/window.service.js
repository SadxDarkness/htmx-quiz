const { generateWindowId, getMaxZIndex, windowDefaults } = require('../utils/window.utils');

const windows = new Map();

const windowTypes = new Map();

const registerWindowType = (type, config) => {
  windowTypes.set(type, {
    title: config.title || type,
    width: config.width || 400,
    height: config.height || 300,
    template: config.template,
    loadContent: config.loadContent,
    centered: config.centered === true,
  });
};

const openWindow = async (type, options = {}) => {
  const typeConfig = windowTypes.get(type);
  if (!typeConfig) {
    throw new Error(`Window type "${type}" not registered`);
  }

  const id = options.id || generateWindowId(type);
  const zIndex = getMaxZIndex(Object.fromEntries(windows)) + 1;

  const window = {
    id,
    type,
    title: options.title || typeConfig.title,
    zIndex,
    isMinimized: false,
    isMaximized: false,
    centered: options.centered ?? typeConfig.centered ?? false,
    position: { ...windowDefaults.position },
    size: { width: typeConfig.width, height: typeConfig.height },
    template: typeConfig.template,
    content: options._content || null,
  };

  windows.set(id, window);

  return window;
};

const closeWindow = (id) => {
  const window = windows.get(id);
  if (!window) return null;

  windows.delete(id);
  return window;
};

const focusWindow = (id) => {
  const window = windows.get(id);
  if (!window) return null;

  window.zIndex = getMaxZIndex(Object.fromEntries(windows)) + 1;

  return window;
};

const minimizeWindow = (id) => {
  const window = windows.get(id);
  if (!window) return null;

  window.isMinimized = true;
  return window;
};

const maximizeWindow = (id) => {
  const window = windows.get(id);
  if (!window) return null;

  window.isMaximized = !window.isMaximized;
  return window;
};

const restoreWindow = (id) => {
  const window = windows.get(id);
  if (!window) return null;

  window.isMinimized = false;
  return window;
};

const moveWindow = (id, x, y) => {
  const window = windows.get(id);
  if (!window || window.isMaximized) return null;

  window.position.x = x;
  window.position.y = y;
  window.centered = false;
  window.zIndex = getMaxZIndex(Object.fromEntries(windows)) + 1;

  return window;
};

const getWindow = (id) => {
  return windows.get(id);
};

const getAllWindows = () => {
  return Array.from(windows.values()).sort((a, b) => a.zIndex - b.zIndex);
};

const getActiveWindows = () => {
  return getAllWindows().filter(w => !w.isMinimized);
};

const getWindowType = (type) => {
  return windowTypes.get(type);
};

module.exports = {
  registerWindowType,
  openWindow,
  closeWindow,
  focusWindow,
  minimizeWindow,
  maximizeWindow,
  restoreWindow,
  moveWindow,
  getWindow,
  getAllWindows,
  getActiveWindows,
  getWindowType
};