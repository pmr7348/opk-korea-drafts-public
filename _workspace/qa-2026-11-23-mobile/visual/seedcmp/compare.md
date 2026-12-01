# 폼 → OPK 디자인 시스템(SEED 엔진) — 이전 → 이후 (2026-11-23)
이전 = 1차 QA 고친 뒤, 이후 = SEED 부품 + OPK 토큰. 한 장 = 360 이전 | 이후 | 393 이전 | 이후.
- 02-form-error · 02-partner-error: 입력칸 SEED TextField(오류 = 빨간 테두리 + 아이콘 + 문구, 56px), 오류 요약 SEED Callout
- 03-agree-row: SEED Checkbox(tone brand = 초록 + 검정 체크, 직각)
- 08-partner-email: 이메일 포함 모든 칸 한 모양
실제 제출 확인: 파트너 문의 — 빈 값 → 오류 · 요약, 업체 유형(라디오 칩) · 샘플(토글 칩) · 동의 값 전송, 이메일 형식 오류, 완료 화면 OK
기준 문서: docs/design-system/README.md · custom-registry.md
