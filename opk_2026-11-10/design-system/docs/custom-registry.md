# 커스텀 기록 — SEED 와 다르게 한 것

SEED 를 그대로 쓰지 않은 곳마다 번호, 무엇을, 왜. 문서 사이트 각 부품 페이지의 「디자인 토큰」 표와 같은 내용.

## C — SEED 부품 모양 덮기 (`seed/opk-seed.css`)

| 번호 | 부품 | SEED 기본 | OPK | 이유 |
|---|---|---|---|---|
| C01 | Chip | 둥근 사각, 고르면 브랜드 연한 바탕 | 알약, 선 #e1e1e1, 고르면 먹색 + 흰 글, 높이 44 | 고르는 칩만 둥글게(모서리 규칙), 초록 면 쓰지 않음, 누르는 곳 44 |
| C02 | ChipTabs | 둥근 사각 | 알약 | 칩과 같은 모양 |
| C03 | ActionButton | 둥근 사각, 크기 4가지 | 알약 48, 16 / 600 | 버튼은 알약. 다만 사이트는 커스텀 Button(K01)을 씀 |
| C04 | Badge | 둥근 사각 | 알약 | 배지는 둥글게 |
| C05 | Checkbox | 둥근 네모, 초록 채움(tone=brand) | 직각, tone=neutral(먹색), 줄 44 | 상자는 직각, 초록 면 쓰지 않음 |
| C06 | Callout | 둥근 사각 | 직각 | 상자는 직각 |
| C07 | TextField | 둥근 사각, 초점 파랑 | 직각, 초점 잉크 | 입력칸은 직각, SEED 파랑 대신 잉크 |
| C08 | 전체 | `--seed-radius-r*` | 0 | 둥글게 할 부품만 따로 full |
| C09 | 전체 | `--seed-color-stroke-focus-ring` 파랑 | 잉크 #151715 | 초점 색 통일 |
| C10 | Tabs (triggerLayout=hug) | 칸 폭 채움, 목록 아래 회색 선, 흰 바탕, 좌우 16 | 글 폭 밑줄 2px 검정, 사이 24, 아래 선 없음, 16 / 500 #555 → 고르면 600 검정, 누르는 곳 44 (11-26) | 사이트 자료실 탭 측정값. SEED 기본 선 · 여백을 지워 페이지 바탕에 얹힘 |
| C11 | ChipTabs size=medium (보기 전환) | 회색 바탕 칩 36, 사이 8 | 흰 틀 안쪽 4 · 사이 2, 알약 32 · 13 / 600, 고르면 검정 (11-26) | 사이트 시스템 3D / 도면 전환 측정값. C02 칩 탭 모양 위에 보기 전환 크기만 |

## K — OPK 커스텀 부품 (`custom/`)

| 번호 | 부품 | 왜 SEED 가 아닌가 |
|---|---|---|
| K01 | Button (fill / line / glass) | 자리로 정하는 세 종류, 사진 위 유리 버튼, 화살표 시각 보정(왼 24 / 오 20) |
| K02 | TextLink | SEED 에 밑줄 + 화살표 글 링크 없음 |
| K03 | PlayButton | 사진 위 3D 재생 토글(터치 화면만) — SEED 에 없음 |
| K04 | ChoiceCard | 사진이 있는 radio 카드 — SEED 에 없음 |
| K05 | SectionHead | 영문 라벨 → 제목 → 설명 구간 머리 |
| K06 | Card | 직각 사진 카드, 올리면 사진만 1.05 |
| K07 | Badge (photo / tag / brand) | SEED tone 6가지 → OPK 세 가지, 사진 위 유리 |
| K08 | Check / CheckList | 원 바탕 없는 진초록 체크 |
| K09 | FaqItem | 모든 페이지 같은 자주 묻는 질문 틀 |
| K10 | Breadcrumb | 경로 — SEED 에 없음. 13 / #555, 사이 › (11-26) |
| K11 | SectionBar | 긴 상세 페이지 구간 이동 막대 — 같은 페이지 안 링크라 Tabs 대신 (11-26) |
| K12 | Pagination | 쪽 넘기기 — SEED 에 없음. 테두리 · 채움 없는 숫자, 지금 쪽 밑줄 (11-26) |
| K13 | IconButton | 글 없는 원 버튼 — 유리(사진 · 헤더 위), 떠 있는 흰 원, 꺾쇠 .5px 시각 보정 (11-26) |
| K14 | SlideDots | 사진 넘기기 표시 — 지금 24 / 나머지 4, 누르는 곳 44 (11-26) |
| K15 | Sheet | PC 가운데 창 + 폰 화면 전체 — SEED BottomSheet 는 앱용 (11-26) |
| K16 | ActionBar | 폰 상세 바닥 신청 막대 (11-26) |
| K17 | Fab | 오른쪽 아래 떠 있는 알약 — solid / glass / compact 44 (11-26) |
| K18 | DataTable | 바깥 테두리 · 세로 선 없는 표, 폰 카드형 / 첫 칸 고정 (11-26) |
| K19 | Steps | 진초록 번호 01 / 왼쪽 초록 선 순서 목록 (11-26) |
| K20 | InfoRows | 항목 이름 : 값 (dl) (11-26) |

## T — 토큰 추가 (SEED 에 없는 이름)

| 토큰 | 값 | 이유 |
|---|---|---|
| `--opk-glass-*` | 흰 20% / 검정 35% / 흐림 10 / 선 흰 10% | 사진 위 유리 |
| `--opk-color-fg-brand-inverted` | #a9dc7b | 어두운 바탕 초록 글 — 11-25 QA 에서 토큰 밖 값으로 찾아 등록 |
| `--opk-color-bg-neutral-solid-pressed` | #000000 | 채운 버튼 올림 |
| `--opk-size-badge` / `--opk-size-chip` | 28 / 26 | 배지 높이 한 가지 (11-25 QA: 30 ~ 33 제각각) |
| `--opk-timing-function-zoom`, `--opk-duration-*`, `--opk-scale-zoom` | | 움직임 값 한 곳에 |
