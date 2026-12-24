# LedgerLab — 개인 브랜드 사이트

기업 매각을 준비하는 대표와 재무팀을 위한 LedgerLab의 Astro 정적 사이트. 유튜브 ‘한 회사, 다른 가치’ 영상과 블로그의 사례·실험을 연결한다.

## 로컬 실행

```bash
npm install      # 최초 1회
npm run dev      # http://localhost:4321/personal-brand-site/ 미리보기 (저장 시 자동 새로고침)
npm run build    # dist/ 에 정적 빌드
npm run preview  # 빌드 결과 미리보기
```

## 새 글 쓰기

`src/content/blog/` 에 마크다운 파일(`my-post.md`)을 만들고 frontmatter만 채우면
홈 최신 글 4편과 블로그 전체 목록에 반영되고 상세 페이지가 자동 생성된다. 파일명이 곧 URL(slug)이 된다.

```markdown
---
title: "글 제목"
date: 2026-07-01
tag: "방법론"          # 선택
excerpt: "한 줄 요약"   # 선택, 목록에 노출
draft: false           # true면 빌드에서 제외
---

본문 (마크다운)
```

## 자주 손대는 곳

채널 프로필과 영상이 연결하는 `#contact`와 기존 글 주소는 유지한다. 메일 작성 링크는 브라우저에서 메일 앱을 여는 방식이다. 사이트가 문의 내용을 저장하거나 발송하지 않는다.

| 위치 | 내용 |
|------|------|
| `src/pages/index.astro` | 첫 화면, 채널 영상과 최신 글, 회계사 소개 |
| `src/site.ts` | 채널·영상 URL, 문의 주소, 기본 경로 |
| `src/components/Contact.astro` | 매각 미팅 문의 문구, 이메일 작성 양식과 주소 복사 |
| `src/components/Worksheet.astro` | 홈과 첫 사례 글에 공통으로 표시하는 준비표, A4 인쇄 |
| `src/content/blog/thousand-lives.md` | ‘실력인가, 운인가’ 1부 해설, Python 재현 코드와 논문 출처 |
| `src/components/ThousandLives.astro`, `src/lib/thousandLives.ts` | 첫 표본과 10만 묶음 실험. 영상 기록값은 정적으로 표시하고, 재추첨은 브라우저에서 계산한다. |
| `src/content/blog/seller-meeting.md` | 첫 영상 해설. 상세 레이아웃에서 이 글에만 계산 비교와 준비표를 덧붙인다. |
| `src/components/OfferComparison.astro` | 인수자별 가상 이익·배수, 질문과 근거. 이익과 배수를 곱해 제안 금액을 표시한다. |
| `public/ledgerlab-share.png`, `public/case/seller-price-gap.jpg` | 링크 공유용 기본 이미지와 공개 영상 썸네일 |
| `public/fonts/headline.woff2` | 첫 화면 제목용 Noto Serif KR 700 부분 글꼴. 제목을 바꿀 때 새 글자도 확인한다. 라이선스는 같은 폴더의 OFL 파일에 있다. |
| `src/layouts/Base.astro` | 상단 네비게이션, 푸터, 색상 토큰(`:root`) |
| `astro.config.mjs` | 배포 도메인(`site`), GitHub Pages면 `base` (커스텀 도메인 연결 시 `base` 삭제) |
| `public/favicon.svg` | 파비콘 |

## 배포

- **Vercel / Netlify**: 저장소 연결 → 프레임워크 Astro 자동 인식 → 끝. `astro.config.mjs`의 `site`만 도메인으로.
- **GitHub Pages** — 현재 `main` 브랜치에 push하면 Actions가 자동 배포한다. 기존 글의 이미지에도 `/personal-brand-site/` 경로가 들어 있으므로 도메인을 옮기면 함께 점검한다.

## 참고

이 폴더는 DD-Audit 감사 저장소와 **분리된 별도 프로젝트**다.
사이트에는 실제 고객·딜 정보를 절대 게재하지 않는다(모든 사례 익명화·일반화).
