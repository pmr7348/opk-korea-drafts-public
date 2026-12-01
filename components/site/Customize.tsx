"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { options, type Design } from "@/content/site";
import DoorPreview3D from "./DoorPreview3D";
import { Chip } from "seed-design/ui/chip";

type Key = (typeof options)[number]["key"];

export type CzSel = Record<Key, string[]>;
export const initialSel = (design: Design): CzSel => ({
  frame: [design.base.frame],
  glass: [design.base.glass],
  handle: [design.base.handle],
  pattern: [design.base.pattern],
  smart: [],
});

/** value · onChange 를 주면 고른 옵션을 바깥에서 보관(패널을 닫았다 열어도 유지) */
export default function Customize({
  design,
  methodName,
  value,
  onChange,
}: {
  design: Design;
  methodName: string;
  value?: CzSel;
  onChange?: React.Dispatch<React.SetStateAction<CzSel>>;
}) {
  const [inner, setInner] = useState<CzSel>(() => initialSel(design));
  const sel = value ?? inner;
  const setSel = onChange ?? setInner;

  const toggle = (key: Key, name: string, multi?: boolean) =>
    setSel((s) => {
      if (!multi) return { ...s, [key]: [name] };
      const has = s[key].includes(name);
      return { ...s, [key]: has ? s[key].filter((n) => n !== name) : [...s[key], name] };
    });

  const changed = (key: Key) => key !== "smart" && sel[key][0] !== design.base[key as "frame"];

  const href = useMemo(() => {
    const q = new URLSearchParams({
      door: `${methodName} · ${design.name}`,
      opts: options.map((o) => `${o.label}: ${sel[o.key].length ? sel[o.key].join(", ") : "없음"}`).join(" / "),
    });
    return `/showroom/consult?${q.toString()}`;
  }, [sel, design.name, methodName]);

  return (
    <div className="cz">
      <div>
        {options.map((o) => (
          <div className="cz-group" key={o.key}>
            <h3>
              {o.label}
              <span>
                {o.multi ? (sel[o.key].length ? sel[o.key].join(", ") : "선택 안 함 / 여러 개 고를 수 있어요") : sel[o.key][0]}
                {changed(o.key) && " · 바꿈"}
              </span>
            </h3>
            {/* 11-23: SEED 칩 — 하나만 = 라디오 칩(화살표 키 이동), 여러 개 = 토글 칩. 모양은 OPK(직각 · 고르면 잉크) */}
            {o.multi ? (
              <div className="cz-opts opk-chips" role="group" aria-label={o.label}>
                {o.items.map((it) => (
                  <Chip.Toggle key={it.name} variant="outlineWeak" size="large" checked={sel[o.key].includes(it.name)} onCheckedChange={() => toggle(o.key, it.name, true)}>
                    <Chip.Label>{it.name}</Chip.Label>
                  </Chip.Toggle>
                ))}
              </div>
            ) : (
              <Chip.RadioRoot className="cz-opts opk-chips" aria-label={o.label} value={sel[o.key][0]} onValueChange={(v) => v && toggle(o.key, v)}>
                {o.items.map((it) => (
                  <Chip.RadioItem key={it.name} value={it.name} variant="outlineWeak" size="large">
                    {it.swatch && <span className="cz-sw" style={{ background: it.swatch }} aria-hidden="true" />}
                    <Chip.Label>{it.name}</Chip.Label>
                  </Chip.RadioItem>
                ))}
              </Chip.RadioRoot>
            )}
          </div>
        ))}
        <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}>실제 색과 유리는 쇼룸 샘플이나 실측 때 가져가는 샘플로 확인해 주세요.</p>
      </div>
      <aside className="cz-sum" aria-live="polite">
        <DoorPreview3D frame={sel.frame[0]} glass={sel.glass[0]} handle={sel.handle[0]} pattern={sel.pattern[0]} smart={sel.smart} />
        <h3 style={{ marginTop: 20 }}>내가 고른 구성</h3>
        <dl>
          <div><dt>디자인</dt><dd>{design.name}</dd></div>
          {options.map((o) => (
            <div key={o.key}>
              <dt>{o.label}</dt>
              <dd>{sel[o.key].length ? sel[o.key].join(", ") : "—"}</dd>
            </div>
          ))}
        </dl>
        <Link href={href} className="btn2 btn2-fill cz-cta">
          <span className="btn2-t">이 구성으로 상담 신청</span>
          <span className="btn2-a" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </Link>
        <p>가격은 공간 크기와 사양에 따라 달라 상담 후 안내드립니다.</p>
      </aside>
    </div>
  );
}
