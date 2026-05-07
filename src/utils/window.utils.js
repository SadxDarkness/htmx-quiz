const generateWindowId = (type) => {
  return `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const getMaxZIndex = (windows) => {
  const zIndexes = Object.values(windows).map(w => w.zIndex);
  return zIndexes.length ? Math.max(...zIndexes) : 100;
};

const windowDefaults = {
  zIndex: 100,
  isMinimized: false,
  isMaximized: false,
  position: { x: 50, y: 50 },
  size: { width: 400, height: 300 }
};

module.exports = {
  generateWindowId,
  getMaxZIndex,
  windowDefaults
};