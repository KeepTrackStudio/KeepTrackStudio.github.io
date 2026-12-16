# KeepTrackStudio.github.io

KeepTrackStudio 공식 웹사이트. GitHub Pages(`main` 브랜치 루트)로 빌드 없이 그대로 배포됩니다.

## 구조

```
index.html            # 단일 페이지 (KR 기본, EN 토글)
assets/styles.css     # 디자인 시스템 + 반응형
assets/script.js      # KR/EN 전환, 헤더 상태, 스크롤 리빌
assets/logo.jpg       # 원본 로고 이미지
assets/logo-full.png  # 배경 제거 로고 (히어로, WebP 우선 + PNG 대체)
assets/logo-full.webp
assets/logo-mark.png  # 심볼만 크롭 (헤더/푸터)
assets/og-image.png   # OG/SNS 공유 이미지 (1200x630)
assets/icon-192.png, icon-512.png, apple-touch-icon.png, favicon.ico
app-ads.txt           # AdMob 게시자 확인 파일 (수정 금지)
robots.txt, sitemap.xml, site.webmanifest
```

## 수정 방법

- 문구: `index.html`의 텍스트 또는 `assets/script.js`의 `COPY` 객체(ko / en)
- 프로덕트 카드: `index.html`의 `.card` 블록
- 색상/타이포: `assets/styles.css` 상단 `:root` 변수

> CSS/JS를 고쳤다면 `index.html`의 `?v=7` 숫자를 올려 주세요. GitHub Pages가 파일을 10분간 캐시해서,
> 숫자를 올리지 않으면 돌아오는 방문자에게 예전 화면이 보일 수 있습니다.
