// 푸터 연도 자동 표시
document.getElementById('year').textContent = new Date().getFullYear();

// 다크 모드 전환
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
// 기본은 밝은 테마, 버튼을 눌렀을 때만 다크 모드
const isDark = () => root.dataset.theme === 'dark';
const syncIcon = () => (themeBtn.textContent = isDark() ? '☀️' : '🌙');
syncIcon();
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme-v2', next); } catch (e) {}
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
