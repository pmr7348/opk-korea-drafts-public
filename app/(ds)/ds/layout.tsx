import type { Metadata } from "next";
import DsShell from "@/components/ds/DsShell";
import "../ds.css";

/**
 * OPK 디자인 시스템 문서(/ds) — 웹사이트((site))와 다른 route group. 사이트 헤더 · 프리로더 · 격자선 없이 문서 틀만.
 * 토큰(opk-tokens.css) · SEED 부품 CSS 는 루트 레이아웃에서 이미 불러옴 → 문서 미리보기가 사이트와 같은 부품을 그대로 씀
 * 계획 · 기록: _workspace/ds-2026-11-24/
 */
export const metadata: Metadata = {
  title: { default: "OPK Design System", template: "%s | OPK Design System" },
  description: "OPK 웹사이트의 디자인 시스템 — 브랜드, 파운데이션과 디자인 토큰, 컴포넌트 문서",
};

export default function DsLayout({ children }: { children: React.ReactNode }) {
  return <DsShell>{children}</DsShell>;
}
