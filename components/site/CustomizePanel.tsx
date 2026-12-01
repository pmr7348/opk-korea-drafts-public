"use client";

import { useEffect, useState } from "react";
import type { Design } from "@/content/site";
import {
  ResponsiveSidePanelBody,
  ResponsiveSidePanelContent,
  ResponsiveSidePanelRoot,
} from "seed-design/ui/responsive-side-panel";
import Customize, { initialSel, type CzSel } from "./Customize";

const EVT = "opk:customize";

/** 맞춤 옵션 열기 버튼 — 본문 어디서나 */
export function OpenCustomize({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <button className={className} onClick={() => window.dispatchEvent(new Event(EVT))}>
      {children}
    </button>
  );
}

/**
 * 맞춤 옵션 패널 — 11-23: SEED ResponsiveSidePanel(넓은 화면 = 오른쪽 패널, 폰 = 아래에서 올라오는 시트)
 * 포커스 가둠 · Esc · 바깥 눌러 닫기 · 닫기 버튼은 SEED 가 맡음. 모양은 app/opk-components.css(직각 · OPK 토큰).
 * 고른 옵션은 여기서 보관 → 닫았다 열어도 그대로(QA 11-23 d1#2)
 */
export default function CustomizePanel({ design, methodName }: { design: Design; methodName: string }) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<CzSel>(() => initialSel(design));
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(EVT, on);
    if (location.hash === "#customize") setOpen(true);
    return () => window.removeEventListener(EVT, on);
  }, []);
  // 푸터가 보이면 떠 있는 버튼을 숨김 — 푸터 글 · 링크를 가리지 않게(QA 11-23 d1#3)
  const [nearEnd, setNearEnd] = useState(false);
  useEffect(() => {
    const ft = document.querySelector("footer");
    if (!ft) return;
    const io = new IntersectionObserver(([e]) => setNearEnd(e.isIntersecting), { rootMargin: "0px 0px -40px 0px" });
    io.observe(ft);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <button className={`czp-fixed${nearEnd || open ? " off" : ""}`} tabIndex={nearEnd ? -1 : undefined} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
        맞춤 옵션
      </button>
      <ResponsiveSidePanelRoot open={open} onOpenChange={setOpen} sidePanelRootProps={{ size: "small" }}>
        <ResponsiveSidePanelContent className="opk-czp" layerIndex={93} title="나만의 문으로" description="프레임과 유리, 손잡이, 간살을 고르면 상담 신청서에 그대로 담깁니다." showHandle>
          <ResponsiveSidePanelBody>
            <Customize design={design} methodName={methodName} value={sel} onChange={setSel} />
          </ResponsiveSidePanelBody>
        </ResponsiveSidePanelContent>
      </ResponsiveSidePanelRoot>
    </>
  );
}
