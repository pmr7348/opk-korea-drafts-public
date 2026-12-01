import type { Metadata } from "next";
import GReveal from "@/components/g/GReveal";
import FrameSize from "@/components/ds/FrameSize";
import ForceStates from "@/components/ds/ForceStates";
// 사이트((site)/layout.tsx)와 같은 CSS 를 같은 순서로 — 문서(/ds) 미리보기가 실제 부품과 똑같이 그려지게
import "../../(site)/c.css";
import "../../(site)/pencil.css";
import "../../(site)/preloader.css";
import "../../(site)/r-base.css";
import "../../(site)/m.css";
import "../../(site)/sub-m.css";
import "../../(site)/g.css";
import "../../(site)/sub-g.css";
import "../../(site)/qa-1123.css";
import "../../(site)/method-1123.css";
import "../../(site)/brand-1123.css";
import "../../(site)/showroom-1123.css";
import "../../(site)/ent-port-1123.css";
import "../../(site)/enterprise-1123.css";
import "../../(site)/visual-1124.css";
import "./frame.css";
import "./frame-c1.css";
import "./frame-c2.css";
import "./frame-c3.css";

/**
 * /ds 컴포넌트 문서의 미리보기 화면(iframe 안) — 헤더 · 프리로더 · 격자선 없이 부품만.
 * 문서 화면(ds.css)과 사이트 CSS 가 섞이지 않도록 iframe 으로 분리한다. 높이는 FrameSize 가 문서에 알려 줌.
 */
export const metadata: Metadata = { title: "OPK 부품 미리보기", robots: { index: false, follow: false } };

export default function FrameLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="dsf">
        <div className="sub">{children}</div>
      </main>
      <GReveal />
      <FrameSize />
      <ForceStates />
    </>
  );
}
