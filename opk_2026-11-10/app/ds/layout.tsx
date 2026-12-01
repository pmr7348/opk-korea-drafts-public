import type { Metadata } from "next";
import Shell from "@/design-system/site/Shell";
import "@/design-system/site/site.css";

/** /ds — OPK 디자인 시스템 문서. 내용 · 모양은 모두 design-system/site 에 (사이트 머리 · 바닥 없이 따로) */
export const metadata: Metadata = { title: "OPK Design System", robots: { index: false } };

export default function DsLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
