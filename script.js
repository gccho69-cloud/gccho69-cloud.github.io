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

// 앱으로 설치 (홈 화면에 추가)
const installBtn = document.getElementById('installBtn');
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvt = e;
  installBtn.hidden = false;
});
window.addEventListener('appinstalled', () => { installEvt = null; installBtn.hidden = true; });
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
// iOS는 설치 창을 띄울 수 없어 방법을 안내한다
if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) installBtn.hidden = false;
installBtn.addEventListener('click', async () => {
  if (installEvt) {
    installEvt.prompt();
    await installEvt.userChoice;
    installEvt = null;
    installBtn.hidden = true;
  } else {
    alert('Safari 아래쪽의 공유 버튼을 누른 뒤 "홈 화면에 추가"를 선택하면 앱처럼 설치됩니다.');
  }
});

// 서비스 워커: 설치형 앱과 오프라인 열람 지원
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
