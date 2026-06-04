(() => {
  const desktop = document.getElementById('desktop');
  if (!desktop) return;

  let start = null;
  let box = null;

  const canStartMarquee = (target) => {
    if (target.closest('.window')) return false;
    if (target.closest('.shell-icon')) return false;
    return target === desktop || desktop.contains(target);
  };

  const removeBox = () => {
    if (box) {
      box.remove();
      box = null;
    }
    start = null;
    document.body.style.userSelect = '';
  };

  const updateBox = (clientX, clientY) => {
    if (!box || !start) return;

    const rect = desktop.getBoundingClientRect();
    const x1 = start.x - rect.left;
    const y1 = start.y - rect.top;
    const x2 = clientX - rect.left;
    const y2 = clientY - rect.top;

    box.style.left = `${Math.min(x1, x2)}px`;
    box.style.top = `${Math.min(y1, y2)}px`;
    box.style.width = `${Math.abs(x2 - x1)}px`;
    box.style.height = `${Math.abs(y2 - y1)}px`;
  };

  desktop.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !canStartMarquee(event.target)) return;

    const rect = desktop.getBoundingClientRect();
    start = { x: event.clientX, y: event.clientY };

    box = document.createElement('div');
    box.className = 'desktop-marquee';
    box.setAttribute('aria-hidden', 'true');
    desktop.appendChild(box);

    updateBox(event.clientX, event.clientY);
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('pointermove', (event) => {
    if (!start) return;
    updateBox(event.clientX, event.clientY);
  });

  document.addEventListener('pointerup', removeBox);
  document.addEventListener('pointercancel', removeBox);
})();
