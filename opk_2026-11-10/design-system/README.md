# OPK 디자인 시스템 (draft-a-2)

당근 SEED 디자인 시스템 v3.4.0 위에 OPK 토큰과 커스텀 부품을 얹은 디자인 시스템이에요. 2026-11-25 시작.
문서 사이트: **http://localhost:4801/ds** (배포 후 `/ds`)

## 폴더

| 위치 | 내용 |
|---|---|
| `tokens/opk-tokens.css` | OPK 토큰 — 이름과 단계는 SEED 그대로(`--opk-` 앞머리), 값은 OPK. SEED 에 없는 것은 「OPK 확장」. 맨 아래 SEED 연결 · 「정리 예정」 |
| `seed/index.ts` | SEED 불러오기 한 곳 — `app/layout.tsx` 가 이것만 불러옴 |
| `seed/opk-seed.css` | SEED 부품 위 OPK 모양 (C01 ~ C07) |
| `seed/ui/` | SEED 부품 스니펫 (chip, checkbox, text-field, callout, tabs …) |
| `custom/` | OPK 커스텀 부품 — 부품별 파일 + `custom.css`(ods-*) (K01 ~ K09) |
| `site/` | 문서 사이트(/ds) 코드 — 길은 `app/ds/` 에 얇게만 |
| `docs/` | SEED 매핑표, 커스텀 기록, QA 결과, 디자인 수정 사례(`design-fixes.md`) |

## 불러오는 순서

```
app/layout.tsx
  import "@/design-system/seed";   ① SEED base → ② OPK 토큰 → ③ SEED 부품 CSS → ④ opk-seed.css → ⑤ custom.css
  import "./globals.css";          사이트 CSS 가 마지막에 이김
```

## 쓰는 법

```tsx
import { Button, TextLink, SectionHead, Badge, ChoiceCard, FaqItem } from "@/design-system/custom"; // OPK 커스텀
import { Chip } from "@/design-system/seed/ui/chip";                                             // SEED
```

```css
.my-card p { color: var(--opk-color-fg-neutral-muted); margin-top: var(--opk-dimension-x3); }
```

## 규칙

- 화면 CSS 는 숫자 대신 토큰. 의미 토큰(fg / bg / stroke) 먼저, 없으면 원색.
- 새 SEED 부품: 스니펫을 `seed/ui` 에 → `seed/index.ts` 에 부품 CSS 한 줄 → `docs/seed-map.md` 갱신.
- SEED 와 다르게 하면 `docs/custom-registry.md` 에 번호와 이유를 남김.
- 디자인을 고치면 `docs/design-fixes.md` 맨 위 「최근」에 사례 한 덩어리(문제 · 고침 · 규칙 · 커밋)를 남김.
- 사이트를 고치면 문서(/ds)도 함께: 해당 부품 · 파운데이션 페이지, `site/registry.tsx` 의 변경 기록.
- 디자인 규칙 원문은 `CLAUDE.md` 「디자인 규칙」, 문구 규칙은 `docs/ux-writing/guide.md`.

## 사이트 연결 상태 (11-25)

- 사이트 옛 변수 93개(13개 파일)가 OPK 원색 토큰을 가리킴 — 값은 같음, 23쪽 색 비교 0건.
- 토큰 밖 색 146 → 64곳(남은 것은 앱 목업 · 재질 견본 예외와 결정 필요 항목). 자세히: `docs/qa-2026-11-25.md`, /ds/updates/site-qa
- 부품을 디자인 시스템 부품으로 바꾸는 일은 다음 단계(상담 신청서 칩 → 버튼 → 배지 → 자주 묻는 질문).
