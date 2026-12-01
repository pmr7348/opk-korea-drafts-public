# 작업 흐름

한 번의 작업(요청 하나)은 아래 순서로 흘러갑니다. 사람이 하든 Claude 가 하든 같습니다.

## 1. 시작
1. `git pull` — `dasom-v2` 에 팀원 작업이 올라와 있을 수 있음
2. `npm run dev` → http://localhost:4800 (이미 켜져 있으면 그대로)
3. `CLAUDE.md` 디자인 규칙 · `HANDOFF.md` 맨 위 기록 훑기

## 2. 찾기
- 화면에서 고칠 곳의 클래스 이름 → `app/(site)/*.css` · `components/**` 에서 검색
- 문구는 `content/site.ts`(gak 부품은 `content/gk/site.ts`)
- 고치려는 CSS 가 `gk-doors.css` 에만 있으면 **그 파일은 고치지 말고** `c.css` 맨 끝에 덮는 규칙을 둠 (`.gk:not(#g1)…` 아이디 여럿으로 우선순위 확보)

## 3. 고치기
- 시안 · 비교용 캡처 · 임시 스크립트 → `_workspace/drafts/`
- 실제 수정은 해당 페이지 CSS 또는 `c.css`. 주석에 날짜와 이유를 한 줄 (`/* 11-19: 왜 … → 어떻게 */`)
- 여러 페이지에 같은 규칙이면 페이지마다 고치지 말고 공통 규칙 한 곳에

## 4. 확인
- 1440 × 900 · 375(모바일)에서 열어 보기, 콘솔 오류 없는지
- 숫자로: 제목 크기 · 라벨 → 제목 간격 · 색이 `CLAUDE.md` 규칙과 맞는지 (`.claude/agents/design-reviewer.md` 에 맡겨도 됨)
- 점검 결과 메모 → `_workspace/reviews/날짜-페이지.md`
- `npx tsc --noEmit -p .`

## 5. 올리기
1. `git fetch` → 새 커밋이 있으면 `git rebase origin/dasom-v2` (충돌이면 상대 판을 바탕으로 내 변경을 다시 얹기)
2. 커밋: `opk_2026-11-10: 무엇을 · 왜`
3. `git push origin dasom-v2` — **main 에는 직접 올리지 않음**
4. 큰 작업이면 `HANDOFF.md` 맨 위에 날짜 · 바뀐 것 · 남은 것 기록
5. 넘길 결과물(캡처 · 정리표)은 `_workspace/outputs/`
