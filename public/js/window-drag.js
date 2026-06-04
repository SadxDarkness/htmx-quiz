(() => {
  const desktop = document.getElementById('desktop');
  if (!desktop) return;

  let drag = null;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const raiseWindow = (win) => {
    let maxZ = 100;
    desktop.querySelectorAll('.window').forEach((el) => {
      const z = Number.parseInt(el.style.zIndex, 10);
      if (!Number.isNaN(z)) maxZ = Math.max(maxZ, z);
    });
    win.style.zIndex = String(maxZ + 1);
  };

  const syncPosition = (id, x, y) => {
    const body = new URLSearchParams({
      x: String(Math.round(x)),
      y: String(Math.round(y)),
    });

    fetch(`/window/move/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
  };

  desktop.addEventListener('pointerdown', (event) => {
    const titleBar = event.target.closest('.title-bar');
    if (!titleBar || event.target.closest('.title-bar-controls')) return;

    const win = titleBar.closest('.window');
    if (!win || win.hasAttribute('hidden') || win.dataset.maximized === 'true') return;

    event.preventDefault();

    const desktopRect = desktop.getBoundingClientRect();
    const rect = win.getBoundingClientRect();

    win.style.transform = 'none';
    win.style.left = `${rect.left - desktopRect.left}px`;
    win.style.top = `${rect.top - desktopRect.top}px`;

    raiseWindow(win);

    drag = {
      win,
      id: win.id,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      desktopRect,
    };

    document.body.style.userSelect = 'none';
  });

  document.addEventListener('pointermove', (event) => {
    if (!drag) return;

    const { win, offsetX, offsetY, desktopRect } = drag;
    const maxX = desktop.clientWidth - win.offsetWidth;
    const maxY = desktop.clientHeight - win.offsetHeight;

    const x = clamp(event.clientX - desktopRect.left - offsetX, 0, Math.max(0, maxX));
    const y = clamp(event.clientY - desktopRect.top - offsetY, 0, Math.max(0, maxY));

    win.style.left = `${x}px`;
    win.style.top = `${y}px`;
  });

  const endDrag = () => {
    if (!drag) return;

    const { win, id } = drag;
    drag = null;
    document.body.style.userSelect = '';

    const x = Number.parseFloat(win.style.left) || 0;
    const y = Number.parseFloat(win.style.top) || 0;
    syncPosition(id, x, y);
  };

  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
})();
