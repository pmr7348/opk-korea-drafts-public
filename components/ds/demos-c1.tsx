"use client";

import { useEffect, useRef, useState } from "react";
import Dropdown from "@/components/g/Dropdown";

/**
 * 11-26 갈래 1 — 상태가 필요한 미리보기(드롭다운 열기, 넓은 화면 장면을 작게 보여 주기)
 */

/** 드롭다운 한 칸 — 엔터프라이즈 시스템 계산기(SystemPlus)와 같은 sy-fields 칸. open 이면 실제 버튼을 눌러 목록을 엶 */
export function DdFig({ open = false, value = "10", unit = true, labels }: { open?: boolean; value?: string; unit?: boolean; labels?: string[] }) {
  const [t, setT] = useState(value);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) box.current?.querySelector<HTMLButtonElement>(".opk-dd-btn")?.click();
  }, [open]);
  const vals = ["8", "10", "11"];
  return (
    <div ref={box} className="sy-fields dsf-c1-ddf">
      <label>
        <span>유리 두께</span>
        <Dropdown className="opk-dd-sm" label="유리 두께" value={t} onChange={setT} options={vals.map((x, i) => ({ value: x, label: labels?.[i] ?? x }))} />
        {unit && <em>mm</em>}
      </label>
    </div>
  );
}

/** 폼 안에 놓은 기본 드롭다운(.opk-dd) — 「하지 않아요」 그림용 */
export function DdPlain({ options, placeholder }: { options: string[]; placeholder?: string }) {
  const [v, setV] = useState("");
  return <Dropdown label="관심 있는 문 방식" value={v} onChange={setV} placeholder={placeholder} options={options.map((o) => ({ value: o, label: o }))} />;
}

/** 넓은 화면(PC 헤더처럼 901px 이상에서만 보이는 모양)을 좁은 칸에 — 안쪽 iframe 을 w 폭으로 그린 뒤 칸 폭에 맞게 줄임 */
export function Scaled({ src, w = 1280, h = 520 }: { src: string; w?: number; h?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.3);
  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / w));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={box} className="dsf-c1-scaled" style={{ height: h * k }}>
      <iframe src={src} title="넓은 화면 미리보기" tabIndex={-1} style={{ width: w, height: h, transform: `scale(${k})` }} />
    </div>
  );
}
