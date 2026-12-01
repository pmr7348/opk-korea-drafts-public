# 디자인 사진 새로 만들기 — 이전 → 이후 (2026-11-23)

- 도구: **GPT / Codex** (`codex exec` + 내장 image_gen, 로그인된 Codex 앱 계정) — 소스 폴더 `_assets/sources/2-gpt-codex/` (brief · prompts · raw · select · export)
- 만든 것: 디자인 32종(문 방식 8 × 4) 각각 이름의 프레임 색 · 유리 · 손잡이 · 간살 · 공간에 맞춘 실사 + 포켓도어 첫 사진 1장 = 33장, 모두 1차에 채택(다시 만든 것 없음)
- 사이트: `public/media/generated/looks/<방식>-d<번호>.webp`, `public/media/generated/pocket-hero.webp` → 「AI 연출 이미지」 표시 자동, 카드용 작은 사진(thumb) 다시 만듦
- 연결: `content/site.ts` buildDesigns 의 image, bannerImage.pocket

| 이미지 | 무엇이 바뀌었나 |
|---|---|
| L2-method-cards.jpg · L5-pocket-cards.jpg | 문 방식 페이지 디자인 카드: 전부 검정 프레임 공용 컷 → 이름대로(밀크 라인 = 밝은 밀크 프레임, 그레이 미스트 = 샤틴 + 가로 간살, 블랙 슬림 = 세로 간살, 브론즈 리브 = 브론즈 결 유리) |
| L3-doors-designs.jpg | /doors 「디자인」 보기 32장 같은 기준 |
| L1-d1-hero.jpg · L6-swing-d4.jpg · H2-d1-hero-open | 디자인 상세 큰 사진(좁은 상자 → 화면 가득) |
| H3-d1-pair · H4-pivot-pair (after 만) | 디자인 상세 사진 두 장: 방식 공용 사진(다른 색 문) → 이 디자인 전체 + 프레임 아래쪽 디테일 |
| L4-pocket-hero.jpg · H1-pocket-hero-open | 포켓도어 첫 사진: 흰 벽 · 소파만 → 문이 벽 쪽으로 들어간 장면(issues doors-pocket#5) |

다시 만들 때: `_assets/sources/2-gpt-codex/prompts/<이름>-v01.txt` 를 고쳐 `npx @openai/codex exec --skip-git-repo-check -s workspace-write -C . - < 그 파일` (프롬프트는 반드시 표준 입력으로 — 명령줄로 넘기면 윈도우에서 첫 줄만 넘어가 엉뚱한 그림이 나옴, `raw/_fail-milk-splash.png`)
