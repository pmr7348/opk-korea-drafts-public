# 디자인 카드 3D 열림 영상 — 2026-11-24

요청: 문 디자인 카드에 마우스를 올리면 그 문의 여는 방식(슬라이딩 / 포켓 / 폴딩 / 여닫이 …)이 3D로 열리게.
기준: 기획(dasom-v2) `components/gk/c/DoorsCatalog.tsx` · `DoorMotion.tsx` 결, 영상 소스는 기획과 같은 `public/media/motion/*.mp4`(Blender 렌더, 방식별 8개).

## 동작
- PC: 카드에 마우스를 올리거나 키보드로 고르면 사진 위로 3D 영상이 나타나 처음부터 재생, 떼면 멈추고 사진으로
- 폰(터치): 카드가 화면 가운데쯤 오면 재생, 벗어나면 멈춤
- 영상은 재생할 때만 받음(preload none), 「움직임 줄이기」 설정이면 사진만
- 배지: 사진일 때 「AI 연출 이미지」 → 영상일 때 「3D 연출 / ○○ 여는 모습」(폰은 「3D 연출」만)

## 적용
- /doors/all (문 고르기) · /doors/spaces/[공간] · /doors/styles/[느낌] 디자인 카드
- 코드: `components/c/CardMotion.tsx`(새), `components/c/DoorsAll.tsx`, `components/site/sub.tsx`(SubCards `motion` 항목), 공간 · 느낌 페이지, `app/(site)/visual-1124.css`
- 같이 고침: 문 고르기 「○○ 문 고르는 법 보기」 링크가 격자 밖(x=0) → 바깥 여백 안으로

## 캡처 (이전 → 이후)
- `all/pc-card1-before.jpg` → `all/pc-card1-motion.jpg` (퍼펙트 슬라이딩), `pc-card3-*` (폴딩)
- `all/mo-card1-*`, `mo-card2-*` (폰, 화면 가운데 재생)
- `space/` 거실, `style/` 블랙 라인
