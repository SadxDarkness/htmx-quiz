(() => {
  const STORAGE_KEY = 'htmx-quiz-sound-enabled';

  const openSound = new Audio('/sounds/shortcut-open.wav');
  openSound.preload = 'auto';
  openSound.volume = 0.55;

  const isSoundEnabled = () => localStorage.getItem(STORAGE_KEY) !== 'false';

  const setSoundEnabled = (enabled) => {
    localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
  };

  const play = () => {
    if (!isSoundEnabled()) {
      return;
    }

    openSound.currentTime = 0;
    openSound.play().catch(() => {});
  };

  const initSoundToggle = (root) => {
    const checkbox = root.querySelector('#sound-enabled');

    if (!checkbox || checkbox.dataset.soundInit === 'true') {
      return;
    }

    checkbox.dataset.soundInit = 'true';
    checkbox.checked = isSoundEnabled();

    checkbox.addEventListener('change', () => {
      setSoundEnabled(checkbox.checked);

      if (checkbox.checked) {
        play();
      }
    });
  };

  const scan = (node) => {
    if (!node || !node.querySelectorAll) {
      return;
    }

    if (node.matches?.('#sound-enabled')) {
      initSoundToggle(node.closest('.settings-panel') || document);
      return;
    }

    node.querySelectorAll('.settings-panel').forEach(initSoundToggle);
  };

  document.body.addEventListener('htmx:beforeRequest', (event) => {
    const elt = event.detail.elt;
    const path = event.detail.pathInfo?.requestPath || elt?.getAttribute?.('hx-post') || '';

    if (path.includes('/window/open/') || path.includes('/window/close/')) {
      play();
    }
  });

  document.addEventListener('DOMContentLoaded', () => scan(document));
  document.body.addEventListener('htmx:afterSwap', (event) => {
    scan(event.detail.target);
  });
})();
