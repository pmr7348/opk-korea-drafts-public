# 2. 3D 그래픽/아이콘 · 실사 이미지 — 지피티/코덱스

## folding-photos · 폴딩도어 실사 (대기)
다른 7개 방식은 `public/media/doors/<slug>-1~4.jpg` 와 `stage-<slug>.jpg` 가 있는데, 폴딩만 없다.
지금은 생성 이미지 `generated/folding-wide.webp` · `doors/card-folding.jpg` 로 대신 쓰는 중.

| 파일명 | 크기 | 내용 |
|---|---|---|
| `folding-1.jpg` ~ `folding-4.jpg` | 1664×2496 (세로 2:3) | 4짝 폴딩도어. 1 닫힘 · 2 반쯤 접힘 · 3 다 접힘 · 4 손잡이 · 경첩 근접 |
| `stage-folding.jpg` | 2496×1664 (가로 3:2) | 거실 ↔ 테라스 사이 폴딩도어, 다 열린 장면 |

톤은 기존 `doors/pivot-1.jpg` · `doors/pocket-1.jpg` 에 맞춘다: 밝은 웜그레이 벽, 내추럴 오크 바닥, 블랙 슬림 프레임 + 투명 유리, 낮 자연광, 사람 없음, 글자 · 로고 없음.

## gnb-menu · 상단 메가 메뉴 옆 사진 (완료, 11/05 — Codex 생성, 원본은 gnb-menu/ · 사이트용 webp 는 public/media/generated/)
PC 상단 메뉴(브랜드 · 쇼룸)에 올리면 오른쪽에 하위 메뉴 뜻과 맞는 사진이 나온다 (`components/mo/MoMega.tsx` 의 `SIDE`).
OPK 이야기 · 회사 · 파주 쇼룸은 있는 사진으로 맞췄고, 아래 둘은 Codex(VS Code 확장의 codex.exe `exec`)로 만들어 넣었다 — 실제 크기 1448×1086.
다시 만들면 `public/media/generated/` · `public/media/thumb/generated/` 에 같은 이름의 webp 로 덮어쓴다.

| 파일명 | 크기 | 메뉴 | 내용 |
|---|---|---|---|
| `care-install.webp` | 2048×1536 (가로 4:3) | 끝까지 책임 | 설치 기사(OPK 마스터)가 막 단 슬라이딩 중문 옆에서 문틀 안쪽의 작은 QR 스티커를 휴대폰으로 확인하는 장면. 손 · 상체만, 얼굴은 화면 밖. 무릎 높이에 공구 가방 |
| `showroom-consult.webp` | 2048×1536 (가로 4:3) | 쇼룸 방문 · 상담 신청 | 쇼룸 상담 테이블에서 고객 두 명과 상담 직원이 유리 · 프레임 색 샘플 칩과 도면을 함께 보는 장면. 손 · 테이블 위 위주, 뒤로 흐린 슬라이딩 중문 전시 |

톤은 `generated/history-showroom.webp` · `history-origin.webp` 에 맞춘다: 밝은 웜 베이지 · 트래버틴 테이블, 오크, 블랙 슬림 프레임, 낮 자연광, 글자 · 로고 없음, 다른 회사 제품 · 상표 없음.

## 3d-icons (지금은 필요 없음)
이번 작업에서 3D 아이콘이 필요한 곳은 없다. 생기면 여기에 적는다.
