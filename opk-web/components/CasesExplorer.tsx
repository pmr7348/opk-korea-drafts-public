"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cases } from "@/content/misc";
import { products } from "@/content/products";
import MediaSlot from "./MediaSlot";

export default function CasesExplorer() {
  const [prod, setProd] = useState("전체");
  const [type, setType] = useState("전체");
  const prods = ["전체", ...Array.from(new Set(cases.map((c) => c.product)))];
  const types = ["전체", "아파트", "주택", "상업"];
  const list = cases.filter((c) => (prod === "전체" || c.product === prod) && (type === "전체" || c.type === type));
  const btn = (on: boolean) => `h-9 border px-4 text-[15px] transition-colors ${on ? "border-ink bg-ink text-paper" : "hairline text-graphite hover:border-ink"}`;
  return (
    <>
      <div className="flex flex-col gap-4 border-y hairline py-8 md:flex-row md:gap-12">
        <div className="flex flex-wrap items-center gap-2"><span className="eyebrow mr-3 text-[13px] text-stone">도어</span>{prods.map((p) => <button key={p} onClick={() => setProd(p)} className={btn(prod === p)}>{p === "전체" ? p : products.find((x) => x.slug === p)?.name}</button>)}</div>
        <div className="flex flex-wrap items-center gap-2"><span className="eyebrow mr-3 text-[13px] text-stone">유형</span>{types.map((t) => <button key={t} onClick={() => setType(t)} className={btn(type === t)}>{t}</button>)}</div>
      </div>
      <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => {
            const p = products.find((x) => x.slug === c.product)!;
            return (
              <motion.div key={c.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <Link href={`/cases/${c.id}`} className="group block">
                  <MediaSlot label={`시공 사진 · ${c.title}`} door={p.door} open={0.3} className={`${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"} transition-transform duration-700 ease-[var(--ease-door)] group-hover:scale-[0.985]`} />
                  <p className="mt-5 text-[18px] font-semibold">{c.title}</p>
                  <p className="mt-1 text-[15px] text-stone">{c.region} · {c.type} {c.size} · {p.name}</p>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      {list.length === 0 && <p className="py-20 text-center text-stone">조건에 맞는 시공 사례가 없습니다. 다른 조건을 골라 보세요.</p>}
    </>
  );
}
