# 소스 생성 작업 폴더 (10-28 v3 시안, 2026-11-23~)

사이트에 들어갈 그래픽 · 이미지 · 3D 원본을 **도구별로** 만들고 고르는 곳. 사이트가 실제로 읽는 건 `public/media/` 뿐이다. 여기서 고른 최종본만 그쪽으로 옮긴다.
원칙: **필요할 때마다, 디테일하고 퀄리티 높게** 만든다. 한 번에 여러 안을 만들고 실제 화면에 넣어 본 뒤 고른다(시안 캡처로 확인).

## 도구별 맡는 일
| 폴더 | 도구 | 만드는 것 | 결과 형식 |
|---|---|---|---|
| `1-2d-claude/` | Claude | 2D 그래픽: 선 일러스트 · 도식(문 구조 · 레일 단면 · 여는 방식) · 아이콘 선화 · 패턴 · 지도 | SVG(우선) · PNG |
| `2-gpt-codex/` | GPT / Codex | 3D 아이콘 그래픽, 실사(연출) 이미지: 공간 · 문 · 디테일 컷 | PNG · JPG(원본) → WebP |
| `2-gpt-codex/figma-planb/` | Figma (플랜 B) | GPT 결과가 안 맞을 때: 아이콘 다듬기 · 합성 · 보정 | PNG · SVG |
| `3-blender/` | Blender 5.2 | 3D 모델링(문 · 프레임 · 하드웨어), 3D 렌더 컷, 3D 모션(열림 · 레일 움직임) | .blend · PNG(투명) · MP4 / WebM |

## 폴더 안 흐름 (모두 같음)
```
brief/    무엇을 · 어디에(페이지 · 구간 · 칸 크기 · 비율) · 참고 · 하지 말 것  ← 먼저 쓴다
prompts/  (GPT) 실제로 넣은 프롬프트 — 같은 결을 다시 만들 수 있게 그대로 남김
work/ · models/ · scripts/   작업 중 파일
raw/ · renders/              뽑아 낸 후보 전부
select/                      고른 것(이유 한 줄)
export/                      사이트용 최종본(크기 · 형식 맞춤) → public/media/ 로 복사
```

## 이름 규칙
`<페이지>-<구간>-<대상>-v<번호>.<확장자>` — 예: `brand-smooth-roller-v02.png`, `doors-ps-rail-section-v01.svg`, `enterprise-type-factory-icon-v03.png`
최종본은 `public/media/<묶음>/` 에 의미 있는 이름으로(버전 번호 뺌): `public/media/generated/roller-detail.webp`

## 사이트에 넣을 때
1. `export/` 최종본 → `public/media/...` 복사 (사진 · 실사 = WebP 품질 80 안팎, 가로 2400px 이하 / 아이콘 = 투명 PNG 또는 SVG)
2. 카드용 작은 사진 다시 만들기: `node _assets/scripts/make_thumbs.js`
3. AI 로 만든 사진은 `public/media/generated/` 에 → 화면에 「AI 연출 이미지」 표시가 자동으로 붙음(sub.tsx `note()`)
4. 로컬(http://localhost:3500) 360 · 393 · 1440 에서 캡처로 확인

## 품질 기준 (이 시안)
- 결: 밝은 웜 화이트 공간 · 얇은 금속 프레임 · 유리, 초록 포인트(#6eb92b)는 한 곳만
- 실사: 문이 주인공(문이 화면 1/3 이상), 같은 페이지 안 같은 사진 두 번 금지, 프레임 색 · 유리가 디자인 이름과 맞을 것
- 3D 아이콘 · 렌더: 같은 조명 · 같은 보는 방향 · 같은 재질 세트(흰 점토 · 은색 금속 · 초록 한 곳), 투명 배경 + 바닥 그림자
- 모션: 3~6초 반복, 첫 · 끝 장면 같게, WebM(VP9) + MP4(H.264) 두 가지, 포스터 이미지 함께

## 저장소
`.blend` · `models/` 등 큰 원본은 저장소에 올리지 않음(.gitignore). brief · prompts · scripts · README 는 올려도 됨.
