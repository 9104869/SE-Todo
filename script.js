
// ==============================
// 着せ替え機能
// ==============================

const themeSelect = document.getElementById('theme-select');

const THEME_KEY = 'class-todo-theme-v1';

const allowedThemes = [
  'gray',
  'pink',
  'lavender',
  'beige'
];

// テーマを適用する
function applyTheme(theme) {
  if (!allowedThemes.includes(theme)) {
    theme = 'gray';
  }

  document.body.dataset.theme = theme;
  themeSelect.value = theme;
}

// 保存されているテーマを読み込む
function loadTheme() {
  let savedTheme = 'gray';

  try {
    savedTheme = localStorage.getItem(THEME_KEY) || 'gray';
  } catch (error) {
    console.log('テーマを読み込めませんでした');
  }

  applyTheme(savedTheme);
}

// テーマを変更・保存する
themeSelect.addEventListener('change', () => {
  const selectedTheme = themeSelect.value;

  applyTheme(selectedTheme);

  try {
    localStorage.setItem(THEME_KEY, selectedTheme);
  } catch (error) {
    console.log('テーマを保存できませんでした');
  }
});

// 最初にテーマを読み込む
loadTheme();
