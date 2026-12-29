const button = document.getElementById('theme');
const page = document.documentElement;
let initial = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try { initial = localStorage.getItem('study-theme') || initial; } catch {}
function setTheme(name) {
  page.dataset.theme = name;
  const text = name === 'dark' ? '밝은 화면으로 변경' : '어두운 화면으로 변경';
  button.title = text;
  button.setAttribute('aria-label', text);
}
setTheme(initial);
button.hidden = false;
button.addEventListener('click', () => {
  const next = page.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('study-theme', next); } catch {}
});
