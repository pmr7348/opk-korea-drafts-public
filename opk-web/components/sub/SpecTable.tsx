"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Door } from "@/content/doors";

/**
 * 시스템 사양표 — 값이 없는 행은 뺀다. 판매형이 둘이면 형식 탭(알약)으로 나눈다.
 * 모든 값이 비면 "사양은 상담으로 안내해 드립니다".
 */
export default function SpecTable({ specs, source }: { specs: Door["specs"]; source: string }) {
  const forms = specs.map((s) => ({ ...s, rows: s.rows.filter(([, v]) => v) }));
  const [i, setI] = useState(0);
  if (forms.every((f) => !f.rows.length)) {
    return <p className="rounded-[24px] bg-paper-2 p-8 text-[18px] text-graphite">사양은 상담으로 안내해 드립니다.</p>;
  }
  const cur = forms[i];
  return (
    <div>
      {forms.length > 1 && (
        <div role="tablist" className="mb-6 inline-flex gap-1 rounded-full bg-[#f2f4f6] p-1">
          {forms.map((f, k) => (
            <button key={f.form} role="tab" aria-selected={i === k} onClick={() => setI(k)}
              className={`relative rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${i === k ? "text-white" : "text-[#6b7684] hover:text-[#191f28]"}`}>
              {i === k && <motion.span layoutId="spec-tab" className="absolute inset-0 rounded-full bg-[#191f28]" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />}
              <span className="relative">{f.form}</span>
            </button>
          ))}
        </div>
      )}
      <motion.dl key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid gap-px overflow-hidden rounded-[24px] bg-white sm:grid-cols-2">
        {cur.rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 bg-paper-2 px-6 py-5 sm:odd:last:col-span-2 md:px-8 md:py-6">
            <dt className="shrink-0 text-[15px] text-[#6b7684]">{k}</dt>
            <dd className="num text-right text-[19px] font-semibold tracking-[-0.02em] text-ink md:text-[21px]">{v}</dd>
          </div>
        ))}
      </motion.dl>
      <p className="mt-5 text-[13px] text-[#8b95a1]">{source}</p>
    </div>
  );
}
