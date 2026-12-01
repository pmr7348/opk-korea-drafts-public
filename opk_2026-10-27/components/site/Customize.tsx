"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { options, type Design } from "@/content/site";
import DoorPreview from "./DoorPreview";

type Key = (typeof options)[number]["key"];

export default function Customize({ design, methodName }: { design: Design; methodName: string }) {
  const [sel, setSel] = useState<Record<Key, string[]>>({
    frame: [design.base.frame],
    glass: [design.base.glass],
    handle: [design.base.handle],
    pattern: [design.base.pattern],
    smart: [],
  });

  const toggle = (key: Key, name: string, multi?: boolean) =>
    setSel((s) => {
      if (!multi) return { ...s, [key]: [name] };
      const has = s[key].includes(name);
      return { ...s, [key]: has ? s[key].filter((n) => n !== name) : [...s[key], name] };
    });

  const changed = (key: Key) => key !== "smart" && sel[key][0] !== design.base[key as "frame"];

  const href = useMemo(() => {
    const q = new URLSearchParams({
      door: `${methodName} · ${design.name}`,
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
                {o.multi ? (sel[o.key].length ? sel[o.key].join(", ") : "선택 안 함 · 여러 개 고를 수 있어요") : sel[o.key][0]}
                {changed(o.key) && " · 바꿈"}
              </span>
            </h3>
            <div className="cz-opts" role="group" aria-label={o.label}>
              {o.items.map((it) => (
                <button key={it.name} className="cz-opt" aria-pressed={sel[o.key].includes(it.name)} onClick={() => toggle(o.key, it.name, o.multi)}>
                  {it.swatch && <span className="cz-sw" style={{ background: it.swatch }} />}
                  {it.name}
                </button>
              ))}
            </div>
          </div>
        ))}
        <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}>옵션 종류는 확정 전입니다. 실제 색 · 유리는 쇼룸 샘플로 확인해 주세요.</p>
      </div>
      <aside className="cz-sum" aria-live="polite">
        <DoorPreview frame={sel.frame[0]} glass={sel.glass[0]} handle={sel.handle[0]} pattern={sel.pattern[0]} smart={sel.smart} />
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
        <Link href={href} className="btn btn-dark">
          이 구성으로 상담 신청
        </Link>
        <p>가격은 공간 크기와 사양에 따라 달라 상담 후 안내드립니다.</p>
      </aside>
    </div>
  );
}
