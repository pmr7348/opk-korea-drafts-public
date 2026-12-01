# 다음 세션 인계 — OPK 11-03 v2 (시안 22 「이야기」)

PM과 한국어로 대화. **커밋 · 푸시 · 배포는 PM이 말할 때만.** 화면 바꾸면 캡처해서 직접 보고 보고할 것. 컨셉 통일 작업은 남은 옛 디자인까지 묻지 말고 같이 바꿀 것.

## 이 폴더
- 공유용 정리 판: 예전 스냅숏 · 캡처 작업물 지움, 코드 이름 정리(bl → track/tk, c → main/base — HANDOFF.md 「이름 바꾼 것」)
- 로컬 **4600**: `npm run dev` 또는 start-main.bat (언어팩 생성기를 먼저 돌림) · 워커 `opk-2026-11-03-v2`
- 배포: 서버 끄기 → `rm -rf .next` → `node scripts/i18n-gen.cjs` → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy`
- 캡처: `node _assets/scripts/shot.mjs <url> <out> W H "0|900|..." wait` (js 식 안에 | 쓰면 잘림 → base64 + eval(atob()))

## 언어팩
- 한국어 / · 영어 /en · 중국어(간체) /zh. 헤더 · 전체 메뉴에 KO · EN · 中文
- 한국어 글을 고치면 `npm run i18n` → `i18n/missing.json` 의 빠진 글을 `i18n/dict.json` 에 en · zh 로 추가 → 빠진 글 0 될 때까지
- 생성물(app/en · app/zh · i18n/gen)은 손대지 말 것

## 지금 상태
홈 = 스크롤리텔링 + 로고 「o」 컨셉, 사이트 전체(헤더 · 메뉴 · 푸터 · 서브페이지)도 같은 결(미색 · 먹색 · 「o」 · 로고 초록 #6EB92B). 자세한 건 HANDOFF.md.
