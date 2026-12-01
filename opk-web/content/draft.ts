/**
 * 가데이터 스위치 — 출처 확인 전 값도 화면에 채워 사이트 모습을 본다.
 * 목록 · 확인 상태: Docs/draft-data-checklist.md
 * 오픈 전에는 false로 바꾼다. 그러면 draft()로 감싼 값은 null이 되고, 확인 전 항목은 다시 숨는다.
 * 값이 확인되면 draft()를 벗기고 실제 값을 넣는다.
 */
export const SHOW_DRAFT: boolean = true;

/** 출처 미확인 가데이터. SHOW_DRAFT가 false면 null */
export const draft = <T,>(v: T): T | null => (SHOW_DRAFT ? v : null);

/** 확인된 값이거나, 가데이터 표시 중이면 보여 준다 */
export const visible = (confirmed: boolean) => confirmed || SHOW_DRAFT;
