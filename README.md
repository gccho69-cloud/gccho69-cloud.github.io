# 개인 웹사이트

순수 HTML / CSS / JavaScript로 만든 개인 웹사이트입니다. 빌드 도구 없이 `index.html`을 브라우저로 열면 바로 동작합니다.

## 구조
- `index.html` — 페이지 구성 (헤더, 히어로, 소개, 프로젝트, 연락처, 푸터)
- `style.css` — 스타일 (라이트/다크 테마, 반응형)
- `script.js` — 다크 모드 전환, 모바일 메뉴, 연도 표시
- `assets/` — 이미지 등 정적 파일
- `diary/index.html` — 5년 일기 달력 (2026년 12월부터 기록, 일기·사진은 브라우저(IndexedDB)에 저장되며 메뉴에서 백업 파일로 내보내기/가져오기 가능)

## 로컬에서 보기
```bash
python3 -m http.server 8000
```
브라우저에서 http://localhost:8000 접속


