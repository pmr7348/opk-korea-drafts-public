# UI 시각 디테일 QA — 2026-11-24

- **기준**: 새 스킬 · 에이전트 `ui-visual-detail` / `ui-visual-reviewer` (원본 `Downloads/ui-visual-detail/ui-visual-detail`, 이 프로젝트 `.claude/skills` · `.claude/agents` 에 설치)
- **우선순위**: ① DS 토큰(`app/opk-tokens.css` — 당근 SEED 를 OPK 이름 `--opk-*` 로) ② 규칙집 `rules.md` ③ 레퍼런스 실측값. 최종 판단 = 스크린샷이 실제로 보기 좋은가
- **대상**: 배포본(https://<배포 주소 비공개>) 22쪽, 모바일 375 · PC 1440, 페이지 처음부터 끝까지
- **방법**: 만든 쪽이 스스로 채점하지 않게 검수 에이전트 6개가 페이지 묶음을 나눠 스크린샷을 한 장씩 보고 판정(파일은 고치지 않음) → 모아서 고침 → 같은 자리 다시 찍어 이전 → 이후

## 폴더
| 위치 | 내용 |
|---|---|
| `before/pc/` · `before/mo/` | 이전 — 페이지별 전체 캡처(파일명 `<페이지>-<폭>-<순서>.jpg`, 1장 = 화면 2개 높이), `index-*.json` 페이지 높이 · 장 수 |
| `contrast-tokens.md` | OPK 토큰 색 조합 대비(contrast.py) |
| `findings/` | 검수 에이전트 보고 원문(페이지 묶음별) |
| `findings.md` | 모은 결과 — 수정 필수 · 권장 목록과 처리 상태 |
| `after/` | 이후 — 고친 뒤 같은 페이지 다시 캡처 |
| `compare/` | 이전 → 이후 나란히 붙인 장 + `compare.md` |
