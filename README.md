# 소문난다 포트폴리오 사이트

- 바탕: brazilsingh/motion-designer-website-portfolio-demo (MIT) — 빌드 없는 정적 사이트
- 내용 고치는 곳: `script.js` 맨 위 `CONTENT` (이름·문구·작업물 링크·연락처)
- 작업물: `drive` 칸 = 구글 드라이브 폴더 카드 · `url` 칸에 유튜브 링크를 넣으면 썸네일 재생 카드
- 사진: `assets/me-front.webp`(기본) · `assets/me-mask.webp`(마우스를 올리면 나오는 판 · 같은 크기·같은 구도) — 지금은 브랜드 로고(ico_02)로 만든 판
  지금은 브랜드 글자 이미지다. 본인 사진 두 장으로 바꾸면 된다.
- 로컬 확인: 이 폴더에서 `py -m http.server 8000` → http://127.0.0.1:8000
- 배포: GitHub 새 저장소에 이 폴더 내용을 올리고 Settings → Pages → main / root
