(() => {
  const openSound = new Audio('/sounds/shortcut-open.wav');
  openSound.preload = 'auto';
  openSound.volume = 0.55;

  const play = () => {
    openSound.currentTime = 0;
    openSound.play().catch(() => {});
  };

  document.body.addEventListener('htmx:beforeRequest', (event) => {
    const elt = event.detail.elt;
    const path = event.detail.pathInfo?.requestPath || elt?.getAttribute?.('hx-post') || '';
    if (path.includes('/window/open/') || path.includes('/window/close/')) play();
  });
})();
