# OPK 디자인 시스템 (10-28 v3 시안, 2026-11-23~)

**이름은 OPK, 엔진은 SEED.** 화면 코드는 `--opk-*` 토큰과 OPK 부품만 쓴다. 당근 SEED(v3.4.0)는 구조 · 이름 규칙 · 부품 동작(접근성 포함)을 빌려 오는 엔진이고, SEED 부품이 읽는 `--seed-*` 값은 모두 OPK 토큰에서 온다.

```
app/layout.tsx
 ├ @seed-design/css/base.css        SEED 토큰 원본(엔진)
 ├ app/opk-tokens.css               OPK 토큰 --opk-* (1단 원색 · 2단 의미 · 3단 역할) + 「SEED 연결」(--seed-* ← --opk-*)
 ├ @seed-design/css/recipes/*.css   쓰는 SEED 부품 CSS 만(field · text-input · checkbox · radio · chip · callout · badge …)
 └ app/opk-components.css           SEED 부품 위 OPK 모양(직각 · 1px 선 · 잉크 · 초록)
seed-design/ui/*.tsx                SEED CLI 로 받은 부품 코드(seed-design.json, tsconfig paths "seed-design/*")
```

## 토큰 — 3단
| 단 | 이름 | 예 | 쓰는 곳 |
|---|---|---|---|
| 1 원색 | `--opk-color-palette-{green,gray,red}-{100…1000}` · `--opk-font-size-t1…t14` · `--opk-dimension-x0_5…x18` · `--opk-radius-{none,full}` | green-600 `#6eb92b` | 2단 · 3단을 만들 때만 |
| 2 의미 | `--opk-color-{fg,bg,stroke}-*` | fg-neutral · fg-neutral-subtle · bg-brand-solid · stroke-neutral-weak | 색을 쓸 때 |
| 3 역할 | `--opk-text-*` · `--opk-space-*` · `--opk-size-*` · `--opk-radius` | text-section-title · space-head-content · size-tap | 화면 CSS 에서 크기 · 간격 |

### 색 (흰 바탕 대비)
| 토큰 | 값 | 대비 | 용도 |
|---|---|---|---|
| fg-neutral | #111 | 18.9 | 제목 · 강조 |
| fg-neutral-muted | #2a3038 | 13 | 본문 |
| fg-neutral-subtle | #555d6d | 6.6 | 보조 · 설명 |
| fg-neutral-faint | #6b7079 | 4.9 | 캡션 · 라벨 (12~13px 최소선) |
| fg-brand | #437d17 | 5.0 | 흰 바탕 위 초록 글자 |
| bg-brand-solid | #6eb92b | — | OPK 대표색 바탕 · 포인트(점 · 체크) |
| fg-on-brand | #111 | 7.8 (초록 위) | 초록 바탕 위 글자 — **흰 글씨 금지(2.4)** |
| stroke-neutral-weak | #dcdee3 | — | 칸 1px 선 |
| stroke-neutral-strong | #111 | — | 묶음 위 진한 선 |

### 글 (폰 기준)
| 역할 | 토큰 | 크기 |
|---|---|---|
| 영문 라벨 · 번호 | text-label | 12 (t2) |
| 캡션 · 출처 · 구간 설명 | text-caption | 13 (t3) |
| 카드 설명 · 표 값 · 버튼 | text-sub | 14 (t4) |
| 본문 · 머리 설명 · 입력 | text-body | 16 (t5) |
| 카드 제목 | text-card-title | 18 (t6) |
| 묶음 제목(폼 · 방침) | text-group-title | 20 (t7) |
| 구간 제목 | text-section-title | 26 (t10) |
| 큰 숫자 | text-number | 40 (t13) |

### 간격 · 크기
| 역할 | 토큰 | 값 |
|---|---|---|
| 라벨 → 제목 / 제목 → 설명 | space-label-title / space-title-desc | 8 / 12 |
| 격자 칸 안쪽 · 폰 좌우 | space-cell / space-gutter | 14 / 20 |
| 구간 제목 → 내용 | space-head-content | 40 |
| 폰 구간 위아래 | space-section | 72 |
| 누르는 곳 최소 · 칩 | size-tap · size-control | 44 |
| 두 칸 버튼 · 입력칸 | size-button · size-field | 46 · 56 |
| 모서리 | radius | 0 (원형은 라디오 · 점만) |

## 부품
| 부품 | 출처 | 파일 | 비고 |
|---|---|---|---|
| 입력칸 TextField · Textarea | SEED | seed-design/ui/text-field | 라벨 · 필수 * · 오류 문구 · 아이콘 내장, OPK 모양 덮음 |
| 라디오 RadioGroup | SEED | seed-design/ui/radio-group | 원형 그대로 |
| 칩 Chip.Toggle(여럿) · Chip.RadioRoot/Item(하나) | SEED | seed-design/ui/chip | 직각 · 고르면 잉크 바탕 |
| 체크박스 Checkbox | SEED | seed-design/ui/checkbox | tone=brand(초록 + 검정 체크), 직각 |
| 안내 상자 Callout | SEED | seed-design/ui/callout | 오류 요약 tone=critical |
| 배지 「확인 중」 | SEED Badge 모양 → OPK CSS | `.tag-ga` (opk-components.css) | 서버 컴포넌트에서도 쓰려고 CSS 로 |
| 버튼 [글 \| →] | **OPK 고유** | components/r/Btn.tsx · `.btn2` | SEED ActionButton 대신 — custom-registry C1 |
| 서브 머리 · 구간 머리 · 카드 · 띠 | OPK 고유 | components/site/SubHead · sub.tsx | 4칸 격자 구성 |

## 쓰는 규칙
1. 화면 CSS 에 숫자 색 · 크기를 새로 쓰지 않는다 → `--opk-*` 토큰. 맞는 토큰이 없으면 `opk-tokens.css` 에 먼저 추가하고 이 문서 표에 적는다
2. `--seed-*` 는 `opk-tokens.css` 「SEED 연결」 안에서만 쓴다
3. SEED 부품을 OPK 에 맞게 바꾸면 `opk-components.css` 에 쓰고 `custom-registry.md` 에 기록(무엇 · 왜 · 토큰)
4. 새 SEED 부품: `npx @seed-design/cli@latest add ui:<이름>` → layout.tsx 에 그 부품 recipe CSS import → 화면에서 360 · 393 캡처로 확인

## 옮긴 것 · 남은 것
- ✅ 색: 기존 CSS 12개의 숫자 색 530곳 → `--opk-color-palette-*`(1단 원색), 옛 변수(--ink · --muted · --line · --bg-2 …)도 OPK 토큰을 따름. 화면 차이 0~1%(폰 · PC 12장 픽셀 비교, `_workspace/qa-2026-11-23-mobile/visual/tokens/`)
- ✅ 부품: 입력칸 · 라디오 · 칩 · 체크박스 · 안내 상자 · 배지 · 맞춤 패널 · 탭 · 칩 탭 · 아코디언 · 선택 목록 · 2주 달력 · 파일 첨부 (component-map.md)
- ✅ 글 크기: 단계와 같은 값 428곳 → `--opk-font-size-t*`(화면 변화 0), 단계 밖 184곳 → 가까운 단계(13.5→13 · 14.5→14 · 15.5→16 · 15→짧은 글 14 / 문장 16 · 17→18 · 19 · 21→20). 30px 이상 큰 제목은 시안 고유 큰 글 단계로 유지(T11)
- ✅ 간격: margin · padding · gap 의 단계 값 1,057곳 → `--opk-dimension-x*`(화면 변화 0)
- ✅ 대비: 글 색으로 쓰인 옅은 회색 71곳 → `--opk-color-fg-neutral-faint`(3.4 → 4.9:1)
- 비교: `_workspace/qa-2026-11-23-mobile/visual/tokens · tokens2 · tokens3/` (폰 · PC 12장 픽셀 비교)
- 남음: 원색으로 옮긴 색 중 배경 · 선을 2단 의미 토큰(bg · stroke)으로 한 번 더, 단계 밖 간격(예: 18 · 22 · 30px)과 clamp 안 큰 값 정리
