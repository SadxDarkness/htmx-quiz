const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const REPO = 'https://github.com/alexh/vintage-icons.git';
const TMP = path.join(__dirname, '../.cache/vintage-icons');
const META = path.join(TMP, 'static/icons_metadata.json');
const OUT = path.join(__dirname, '../public/images/icons');

const ICONS = {
  computer_explorer_0: 'my-computer.png',
  directory_closed_0: 'folder.png',
  help_book_small_0: 'help-book.png',
  settings_gear_0: 'settings.png',
  windows_button_1: 'start.png',
  recycle_bin_full_0: 'recycle-bin.png',
  notepad_file_0: 'text-file.png',
  script_file_teal_0: 'script-file.png',
  executable_0: 'executable.png',
  msg_error_0: 'error.png',
  minesweeper_0: 'minesweeper.png',
};

if (!fs.existsSync(META)) {
  fs.mkdirSync(path.dirname(TMP), { recursive: true });
  execSync(`git clone --depth 1 ${REPO} ${TMP}`, { stdio: 'inherit' });
}

const data = JSON.parse(fs.readFileSync(META, 'utf8'));
fs.mkdirSync(OUT, { recursive: true });

for (const [name, filename] of Object.entries(ICONS)) {
  const icon = data.icons.find((item) => item.name === name);
  if (!icon) {
    throw new Error(`Icon not found in metadata: ${name}`);
  }
  const base64 = icon.src.replace(/^data:image\/png;base64,/, '');
  fs.writeFileSync(path.join(OUT, filename), Buffer.from(base64, 'base64'));
  console.log(`Wrote ${filename}`);
}
