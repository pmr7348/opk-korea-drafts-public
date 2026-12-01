# 문 사진 아침 / 저녁 — 2026-11-24

요청: 레퍼런스(opk-prototype 홈 「우리 집 어디에 달까요?」)처럼 문 사진을 아침 / 저녁 토글로. 문 고르기 · 홈 「공간마다」 일관되게.

## 저녁 사진 (A안: 낮 사진을 저녁으로 다시 그림)
- 디자인 32장 + 공간 큰 사진 6장 = 38장, Codex image_gen 으로 원본 사진 편집(같은 문 · 같은 구도 · 같은 가구, 조명만 저녁 — 실내등 · 창밖 해 진 뒤)
- 대조표(낮 → 저녁): `sheet-1~4.jpg`, 첫 4장 `cmp-perfect.jpg` · `cmp-3.jpg` — 문 모양 바뀐 것 없음, 실패 0
- 원본 · 프롬프트: `_assets/sources/2-gpt-codex/{brief/S5-evening.md, prompts/evening, raw/evening, export/evening}`
- 사이트: `public/media/generated/looks-eve/` · `public/media/space-eve/` (+ thumb)

## 토글
- `components/c/DayEve.tsx`: SEED ChipTabs 「아침 / 저녁」 + 사진 겹침. 한 곳에서 고르면 다른 토글도 같이, 다음 방문에도 기억
- 저녁 사진은 처음 저녁을 고를 때만 받고, 서서히(0.6초) 바뀜. 「AI 연출 이미지」 배지 그대로
- 넣은 곳: /doors/all 개수 줄 오른쪽, 홈 「공간마다」 공간 칩 오른쪽(폰은 칩 위)

## 캡처
- 홈: `home-pc-day/eve.jpg`, `home-mo-day/eve.jpg` / 문 고르기: `all-pc.jpg`, `all-mo-day/eve.jpg`

## 추가 (11-24 오후)
- 방식 상세 「○○ 디자인」 · 공간 · 느낌 · 디자인 상세 「다른 디자인」 카드 구간 머리에도 같은 토글(SubCards, 저녁 사진 있는 문 카드일 때만)
- PC 는 구간 머리 오른쪽 2칸(토글 + 버튼), 폰은 제목 아래 토글 → 버튼. 캡처 `space-pc-*`, `space-mo-*`, `design-mo-*`
