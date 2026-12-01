# OPK KOREA 웹사이트 — 홈 1차안

PRD v2(2026-10-16) 기준 메인 페이지. 다른 페이지(회사·제품·기술·자료실·쇼룸·문의)는 다음 차수.

## 실행
```bash
npm install
npm run dev   # http://localhost:3000
```

## 구조
- `app/page.tsx` — 홈 섹션 순서: 히어로 → 시스템 구성 → 8가지 적용 방식 → 기술·성능 숫자 → 회사 → 쇼룸·자료실 → 문의
- `components/HeroHardware.tsx` — 스크롤 고정 히어로. 지금은 SVG 장면, 영상 이미지 시퀀스 수령 시 교체
- `components/Applications.tsx` — "ONE SYSTEM. EIGHT APPLICATIONS." 고정 섹션 + 제품 카드 8개. 3D 영상 원본 수령 시 프레임 안을 `<video>`로 교체
- `messages/ko.ts` — 화면 문구(번역 키). en/zh는 같은 구조로 추가. 지금은 EN/ZH 선택 시 "준비 중" 안내
- `lib/site.ts` — 대표 전화·카카오·제품 목록

## 자리 표시 (교체 필요)
- 대표 전화 `0000-0000`, 상담 시간, 카카오 채널 링크 → `lib/site.ts`
- 로고 → `components/Logo.tsx` (임시 워드마크)
- 성능 숫자 60kg은 하중 충돌(60/80kg) 확인 전 카탈로그 값 → `messages/ko.ts`
- 사업자 정보(대표자·등록번호·주소) → `components/Footer.tsx`
