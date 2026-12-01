# S1 · S2 — 디자인 실사 이미지 brief (GPT / Codex)

## 쓰는 곳 · 크기
- 디자인 상세 큰 사진(화면 가득 넓어지는 사진, 가로) · 문 방식 페이지 카드(세로 4:5 로 잘림) · /doors 디자인 카드(4:5)
- 원본: **3:2 가로, 2400x1600 이상**. 문이 가운데 1/3 안에 오게(세로 4:5 로 잘라도 문이 남도록)
- 결과 저장: `raw/<이름>-v<번호>.png` → 고른 것 `select/` → `export/` (WebP) → `public/media/doors/looks/<방식>-<디자인>.webp`

## 공통 결 (모든 컷 같게)
한국 아파트 실내, 밝은 웜 화이트 벽 · 연한 오크 마루, 낮은 자연광(왼쪽 창), 미니멀 가구 조금, 사람 없음. 문이 주인공(화면 높이의 70% 이상), 천장까지 닿는 슬림 알루미늄 프레임 유리문. 눈높이 카메라, 35mm, 수평 · 수직 똑바로. 사진처럼 사실적, 과한 반사 · 과한 채도 금지, 글자 · 로고 금지.

## 8가지 디자인 (이름은 가안 — 프레임 · 유리 · 손잡이 · 간살을 사진에 정확히)
| 파일 이름 | 디자인 | 프레임 | 유리 | 손잡이 | 간살 | 공간 |
|---|---|---|---|---|---|---|
| milk-line | 밀크 라인 | 밀크 화이트(#efece6) 아주 가는 일자 | 투명 | 가는 일자 | 없음 | 거실 |
| grey-mist | 그레이 미스트 | 라이트 그레이(#c9cbcb) | 샤틴(불투명 흐림) | 매립 | 가로 2개 | 현관 |
| black-slim | 블랙 슬림 | 블랙 얇은 | 투명 | 일자 | 없음 | 드레스룸 |
| bronze-rib | 브론즈 리브 | 다크 브라운 | 브론즈 빛 세로 결(리브) | 일자 | 없음 | 서재 |
| sand-flute | 샌드 플루트 | 샌드 베이지(#cbb89c) | 플루트(물결) | 일자 | 없음 | 주방 |
| charcoal-grid | 차콜 그리드 | 차콜 | 투명 | 일자 | 격자 | 거실 |
| ivory-art | 아이보리 아트 | 아이보리 | 8mm 아트글라스(옅은 무늬) | 매립 | 없음 | 침실 |
| silver-minimal | 실버 미니멀 | 실버 | 투명 | 없음(면) | 없음 | 현관 |

## 프롬프트 틀 (영어로 넣는 걸 권장, `prompts/` 에 실제 넣은 문장 그대로 저장)
```
Photorealistic interior photo of a Korean apartment {space}. A floor-to-ceiling sliding glass door system is the hero of the image, centered, filling 70% of the frame height.
Door: {n}-panel {method}, ultra-slim {frame color} aluminum frame, {glass} glass, {handle} handle, {pattern}.
Warm white walls, light oak floor, soft low daylight from a window on the left, minimal furniture, no people, no text, no logos.
Eye-level camera, 35mm lens, straight verticals, natural colors, high detail, 3:2 landscape, 2400x1600.
```
- {method}: perfect-sliding = 3-panel linked sliding / pocket = single door sliding into the wall cavity (door half inside the wall) / hidden-hanger = top-hung, no floor track
- S2 포켓 첫 사진: pocket 방식으로, 문이 벽 속으로 반쯤 들어간 순간 + 벽 끝 단면이 보이게, 가로 16:9

## 고르는 기준
문 프레임 색 · 유리가 표와 같은지 / 문이 4:5 로 잘라도 남는지 / 8장 조명 · 색감이 서로 같은지 / 손 · 손잡이 · 레일 모양이 망가지지 않았는지
