# KeepTrackStudio.github.io

KeepTrackStudio 공식 웹사이트. GitHub Pages(`main` 브랜치 루트)로 빌드 없이 그대로 배포됩니다.

## 구조

```
index.html            # 단일 페이지 (KR 기본, EN 토글)
assets/styles.css     # 디자인 시스템 + 반응형
assets/script.js      # KR/EN 전환, 헤더 상태, 스크롤 리빌
assets/logo.jpg       # 원본 로고 이미지
assets/logo-full.png  # 배경 제거 로고 (히어로)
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
