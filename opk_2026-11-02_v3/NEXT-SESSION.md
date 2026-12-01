# 다음 세션 인계 — OPK 시안 19 「원 레일」

PM과 한국어로 대화. **커밋 · 푸시 · 배포는 PM이 말할 때만.** 화면 바꾸면 반드시 캡처해서 직접 보고 보고할 것(스크롤은 조금씩 내려가며 — 한 번에 건너뛰면 3D 버그를 놓침).
구조 · 파일 지도는 `HANDOFF.md`.

## 실행 · 배포
- 로컬: `node scripts/i18n-gen.cjs; npx next dev -p 4400` (또는 `start-main.bat`)
- 배포: 로컬 서버 끄기(포트 잡은 node 를 PID 로 종료) → `rm -rf .next` → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy`. 워커 이름은 `wrangler.jsonc`. 빌드가 next/font(구글 글꼴) 오류로 실패하면 한 번 더.

## 지금 상태
- 홈: 첫 화면 RailRing(나선 레일 · 천 · 바퀴 · 검은 원) → 철학 → RailJourney(시스템 · 유리문 · 우리의 방식) → 큰 낱말 → 밝은 끝 화면에서 끝. 연출 RailFx, 모양 home-rail.css.
- 서브페이지: ShellChrome · ShellEnd(짙은 초록 틀 + 흐린 유리 판 배경), 블록은 components/site/sub.tsx · SubHead, 최종 모양 sub-shell.css.
- 언어팩: 한국어 · 영어(/en) · 중국어(/zh) 모두 빠진 글 0개. 언어 바꾸기(LangSwitch)는 서브 위 막대 · 홈 위 막대 · 모바일 메뉴에 있음.
- 정리: 안 쓰는 예전 부품 · CSS 규칙 · 캡처 파일 지움, 부품 이름을 디자인 이름(rail · shell · fx)으로 바꿈.

## 지켜야 할 것 · 함정
- 셰이더 · 템플릿 문자열 안에 한국어 쓰지 말 것(i18n 이 집어감). 새 한국어 글 넣으면 `npm run i18n` → i18n/missing.json 항목을 i18n/dict.json 에 {en, zh}로 채움.
- 홈 위 막대의 밝음 표시는 `.is-light`(RailFx).
- 3D 메시를 매 장면 바꾸면 `frustumCulled = false`. WebGL 캔버스가 쉴 땐 visibility 로 숨길 것.
- 캡처: `node _assets/scripts/shot.mjs <url> <out> W H "js:...|js:..." wait`.

## PM 취향
- 스크롤을 「내린다」는 느낌 없이 장면과 장면이 한 물건으로 이어지는 것(앞 장면에서 끝난 물건이 다음 장면을 엶).
- 과한 장식은 싫어함(두꺼운 틀 · 손잡이 · 큰 흐림 → 「투머치」). 글은 끊기지 않게, 밝은 사진 위 글은 또렷하게, 정렬(왼쪽 끝 맞춤) 꼼꼼히.
- 투명해지며 사라지는 것보다 경로 · 물건으로 자연스럽게 빠지는 것을 선호.
