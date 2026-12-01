# 2. 실사 이미지 · 3D 아이콘 그래픽 — 지피티 / 코덱스

만드는 법: VS Code 확장에 든 `codex.exe exec` 에 기준 사진(`-i`)과 지시문을 주고, 이 폴더에 PNG 로 저장.
공통 톤: 밝은 웜그레이 회벽, 내추럴 오크 바닥, 블랙 슬림 프레임 + 투명 유리, 낮 자연광, 차분한 가구, 사람 · 글자 · 로고 · 워터마크 없음.

## door-wide · 홈 아코디언 가로 실사 (완료 11/06 — Codex)
홈 「여는 방식으로 고르는 문」 펼친 띠의 사진 칸이 가로로 길어(약 1.6~2.1:1) 세로 사진이 잘려 보이던 문제로 새로 만듦.
기준 사진: 각 방식의 `public/media/doors/<slug>-1.jpg` (2연동은 `-2`, 폴딩은 `generated/folding-wide.webp`).
문이 화면 가운데 · 위아래 다 보이게, 오른쪽 아래(손그림 꼬리표 자리)는 비워 둠.

| 원본 (1536×1024, 3:2) | 사이트용 | 장면 |
|---|---|---|
| `perfect-sliding-wide.png` | `public/media/doors/wide/perfect-sliding.webp` | 3연동 유리문이 오른쪽으로 겹쳐 열림, 거실 → 다이닝 |
| `two-panel-sliding-wide.png` | `…/two-panel-sliding.webp` | 2짝 미서기, 한 짝이 다른 짝 뒤로 반쯤 |
| `bi-parting-sliding-wide.png` | `…/bi-parting-sliding.webp` | 가운데에서 양쪽으로 열린 대칭 |
| `pocket-wide.png` | `…/pocket.webp` | 문짝이 벽 안으로 반쯤 들어감 |
| `hidden-hanger-wide.png` | `…/hidden-hanger.webp` | 천장 매립 레일, 바닥 레일 없음 |
| `folding-wide.png` | `…/folding.webp` | 4짝 폴딩, 테라스 쪽으로 접힘 |
| `pivot-wide.png` | `…/pivot.webp` | 축이 안쪽에 있는 피벗 문 45° |
| `swing-wide.png` | `…/swing.webp` | 여닫이 유리문 40° |

다시 만들면 같은 이름으로 덮어쓰고 webp 를 다시 뽑는다(1536px q82 + `public/media/thumb/doors/wide/` 1000px q76).
코드: `content/site.ts` 의 `wideImage` — 홈 아코디언 · 상단 메가 메뉴 · /doors 목록 · 「다른 방식도 보기」가 함께 쓴다.

## door-detail · 방식 상세 페이지 대표 사진 (완료 11/06 — Codex)
문 방식 상세 페이지(/doors/<slug>)의 대표 사진 2종. 기준 사진은 각 방식의 `door-wide/<slug>-wide.png` → 썸네일과 같은 공간 · 같은 문으로 이어짐.

| 원본 | 사이트용 | 쓰는 곳 | 장면 |
|---|---|---|---|
| `<slug>-hero.png` (3:2, 일부 2.2:1) | `public/media/doors/hero/<slug>.webp` | 첫 화면 큰 사진(영문 글자가 뚫린 배너) | 같은 공간을 더 넓게. 문은 정가운데 — PC 2.2:1 · 모바일 세로로 잘려도 문이 남게, 위아래 · 좌우 여백 넉넉히 |
| `<slug>-detail.png` (4:3) | `public/media/doors/detail/<slug>.webp` | 「이런 문입니다」 왼쪽 사진 | 같은 문의 근접 컷 — 겹침 · 손잡이 · 벽 슬롯 · 천장 홈 · 경첩 · 피벗 축 등 그 방식의 핵심 부위 |

코드: `content/site.ts` 의 `heroImage` · `detailImage`. 다시 만들면 hero 는 q84, detail 은 q82 webp + 1000px 썸네일.

## gnb-menu · 상단 메가 메뉴 옆 사진 (완료 — 10-29 v2에서 Codex 로 만든 것을 가져옴)
`care-install.png` (끝까지 책임) · `showroom-consult.png` (쇼룸 방문 · 상담 신청) → `public/media/generated/*.webp`. 코드: `components/c/CMega.tsx` 의 `SIDE`.

## 3d-icons (지금은 필요 없음)
생기면 여기에 적는다.
