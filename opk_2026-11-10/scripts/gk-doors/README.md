# 도어 페이지 전용 스타일(gk-doors.css) 다시 만들기

GNB 「도어」 아래 페이지는 gak 작업 원본을 그대로 씁니다(`app/(site)/doors/**`, `components/gk`, `content/gk`).
gak 의 공통 CSS 를 `.gk` 틀 안에서만 적용되게 바꾼 것이 `app/(site)/doors/gk-doors.css` 입니다. 손으로 고치지 말고 아래 순서로 다시 만드세요.

1. gak 원본 폴더(예: `korea-gak/opk_2026-11-10`)를 준비하고, 개발 서버(4800)를 띄웁니다.
2. 기본 변환 — `imp.json`, `imp-orph.json` 을 잠시 다른 곳으로 옮긴 뒤:
   `node scripts/gk-doors/gkcss.cjs <gak폴더> "app/(site)/doors/gk-doors.css"`
3. 충돌 수집(다솜 공통 규칙이 도어 페이지에 끼어드는 곳, PC · 모바일):
   `node scripts/gk-doors/impscan.mjs scripts/gk-doors/imp.json /doors /doors/designs /doors/spaces/living /doors/styles/light-minimal /doors/folding /doors/folding/d1 /doors/compare /showroom /enterprise/partners` (경로가 많으면 시간 제한에 걸리니 나눠 돌리고 합쳐도 됨)
4. 최종 변환 — 2번 명령을 다시 실행(이번엔 imp.json · imp-orph.json 을 읽어 반영).

우선순위: 다솜 공통 < 다솜 규칙 무효화(.gk + 다솜 선택자) < gak(아이디 5개) < 손으로 맞춘 곳(아이디 6개).
