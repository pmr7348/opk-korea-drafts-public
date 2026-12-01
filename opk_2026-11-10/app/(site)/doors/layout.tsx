import "./gk-doors.css";

/**
 * 11-18 dasom-v2: GNB 「도어」 아래 페이지(목록 · 디자인/공간/느낌 · 방식 상세 · 디자인 상세 · 비교)는 gak 작업이 전담 — gak 원본 그대로.
 * 페이지 · 부품은 gak 원본(components/gk · content/gk), 스타일은 gak 공통 CSS 를 .gk 안에서만 적용(gk-doors.css, 자동 변환).
 * 헤더 · 푸터 · 상담 버튼 · 비교함은 사이트 공통(다솜) 그대로.
 */
export default function DoorsLayout({ children }: { children: React.ReactNode }) {
  return <div className="gk">{children}</div>;
}
