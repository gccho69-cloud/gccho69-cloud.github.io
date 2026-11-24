// 푸터 연도 자동 표시
document.getElementById('year').textContent = new Date().getFullYear();

// 다크 모드 전환
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const isDark = () =>
  root.dataset.theme
    ? root.dataset.theme === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
const syncIcon = () => (themeBtn.textContent = isDark() ? '☀️' : '🌙');
syncIcon();
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncIcon();
});

// 모바일 메뉴
const menuBtn = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);
