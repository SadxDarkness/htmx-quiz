(() => {
  const ROWS = 9;
  const COLS = 9;
  const MINES = 10;

  const pad3 = (value) => String(Math.max(0, Math.min(999, value))).padStart(3, '0');

  const indexToRowCol = (index) => ({
    row: Math.floor(index / COLS),
    col: index % COLS,
  });

  const rowColToIndex = (row, col) => row * COLS + col;

  const getNeighbors = (index) => {
    const { row, col } = indexToRowCol(index);
    const neighbors = [];

    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr === 0 && dc === 0) continue;

        const nr = row + dr;
        const nc = col + dc;

        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
          neighbors.push(rowColToIndex(nr, nc));
        }
      }
    }

    return neighbors;
  };

  const ASSETS = {
    flag: '/images/minesweeper/flag.svg',
    mine: '/images/minesweeper/mine.png',
    face: '/images/minesweeper/face-idle.png',
  };

  const iconHtml = (src, alt) =>
    `<img src="${src}" alt="${alt}" draggable="false" />`;

  const createMinesweeper = (root) => {
    const gridEl = root.querySelector('.ms-grid');
    const faceBtn = root.querySelector('.ms-face');
    const faceImg = faceBtn.querySelector('img');
    const mineCountEl = root.querySelector('.ms-mines');
    const timerEl = root.querySelector('.ms-timer');

    let cells = [];
    let flags = 0;
    let revealedCount = 0;
    let firstClick = true;
    let gameOver = false;
    let timer = 0;
    let timerId = null;

    const stopTimer = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      timerId = setInterval(() => {
        timer += 1;
        timerEl.textContent = pad3(timer);
      }, 1000);
    };

    const updateMineCounter = () => {
      mineCountEl.textContent = pad3(MINES - flags);
    };

    const setFace = (state) => {
      faceImg.src = ASSETS.face;
      faceImg.alt = state === 'win' ? 'Победа' : state === 'dead' ? 'Поражение' : 'Новая игра';
      faceBtn.classList.toggle('ms-face-dead', state === 'dead');
      faceBtn.classList.toggle('ms-face-win', state === 'win');
    };

    const renderCell = (index) => {
      const button = gridEl.children[index];
      const cell = cells[index];

      button.className = 'ms-cell';
      button.innerHTML = '';
      button.removeAttribute('data-n');
      button.disabled = false;

      if (cell.flagged && !cell.revealed) {
        button.classList.add('flagged');
        button.innerHTML = iconHtml(ASSETS.flag, 'Флаг');
        return;
      }

      if (!cell.revealed) {
        button.classList.add('hidden');
        return;
      }

      button.classList.add('revealed');
      button.disabled = true;

      if (cell.mine) {
        button.classList.add('mine');
        button.innerHTML = iconHtml(ASSETS.mine, 'Мина');
        return;
      }

      if (cell.adjacent > 0) {
        button.textContent = String(cell.adjacent);
        button.dataset.n = String(cell.adjacent);
      }
    };

    const renderBoard = () => {
      for (let index = 0; index < cells.length; index += 1) {
        renderCell(index);
      }
    };

    const placeMines = (safeIndex) => {
      const forbidden = new Set([safeIndex, ...getNeighbors(safeIndex)]);
      const available = [];

      for (let index = 0; index < cells.length; index += 1) {
        if (!forbidden.has(index)) {
          available.push(index);
        }
      }

      for (let i = available.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [available[i], available[j]] = [available[j], available[i]];
      }

      const minePositions = available.slice(0, MINES);

      minePositions.forEach((index) => {
        cells[index].mine = true;
      });

      cells.forEach((cell, index) => {
        if (cell.mine) return;

        cell.adjacent = getNeighbors(index).filter((neighbor) => cells[neighbor].mine).length;
      });
    };

    const revealAllMines = () => {
      cells.forEach((cell, index) => {
        if (!cell.mine) return;
        cell.revealed = true;
        renderCell(index);
      });
    };

    const checkWin = () => {
      if (revealedCount === ROWS * COLS - MINES) {
        gameOver = true;
        stopTimer();
        setFace('win');

        cells.forEach((cell, index) => {
          if (cell.mine) {
            cell.flagged = true;
            renderCell(index);
          }
        });
      }
    };

    const floodReveal = (startIndex) => {
      const queue = [startIndex];
      const visited = new Set();

      while (queue.length) {
        const index = queue.shift();

        if (visited.has(index)) continue;
        visited.add(index);

        const cell = cells[index];
        if (cell.flagged || cell.revealed) continue;

        cell.revealed = true;
        revealedCount += 1;
        renderCell(index);

        if (cell.adjacent === 0) {
          getNeighbors(index).forEach((neighbor) => queue.push(neighbor));
        }
      }
    };

    const reveal = (index) => {
      if (gameOver || cells[index].flagged || cells[index].revealed) {
        return;
      }

      if (firstClick) {
        placeMines(index);
        firstClick = false;
        startTimer();
      }

      const cell = cells[index];

      if (cell.mine) {
        cell.revealed = true;
        gameOver = true;
        stopTimer();
        setFace('dead');
        revealAllMines();
        renderCell(index);
        return;
      }

      if (cell.adjacent === 0) {
        floodReveal(index);
      } else {
        cell.revealed = true;
        revealedCount += 1;
        renderCell(index);
      }

      checkWin();
    };

    const toggleFlag = (index) => {
      if (gameOver || cells[index].revealed) {
        return;
      }

      const cell = cells[index];
      cell.flagged = !cell.flagged;
      flags += cell.flagged ? 1 : -1;
      updateMineCounter();
      renderCell(index);
    };

    const reset = () => {
      stopTimer();
      timer = 0;
      timerEl.textContent = pad3(0);
      flags = 0;
      revealedCount = 0;
      firstClick = true;
      gameOver = false;
      updateMineCounter();
      setFace('idle');

      cells = Array.from({ length: ROWS * COLS }, () => ({
        mine: false,
        adjacent: 0,
        revealed: false,
        flagged: false,
      }));

      renderBoard();
    };

    gridEl.innerHTML = '';

    for (let index = 0; index < ROWS * COLS; index += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ms-cell hidden';
      button.setAttribute('aria-label', 'Клетка');

      button.addEventListener('click', () => reveal(index));

      button.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        toggleFlag(index);
      });

      gridEl.appendChild(button);
    }

    faceBtn.addEventListener('click', reset);

    reset();
  };

  const initMinesweeper = (root) => {
    if (root.dataset.msInit === 'true') {
      return;
    }

    root.dataset.msInit = 'true';
    createMinesweeper(root);
  };

  const scan = (node) => {
    if (!node || !node.querySelectorAll) {
      return;
    }

    node.querySelectorAll('.minesweeper-root').forEach(initMinesweeper);
  };

  document.addEventListener('DOMContentLoaded', () => scan(document));
  document.body.addEventListener('htmx:afterSwap', (event) => {
    scan(event.detail.target);
  });
})();
