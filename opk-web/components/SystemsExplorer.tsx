"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/content/products";
import DoorArt from "./DoorArt";
import { Arrow } from "./ui";

const USAGE = ["전체", "현관 중문", "방", "파티션", "드레스룸·주방"] as const;
const MOTION = ["전체", "연동 슬라이딩", "2연동 슬라이딩", "양개", "스윙", "포켓", "히든·행거", "폴딩", "피벗"] as const;

function Group<T extends string>({ label, items, value, onChange }: { label: string; items: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
      <span className="eyebrow w-16 shrink-0 text-[13px] text-stone">{label}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <button key={it} onClick={() => onChange(it)} className={`h-9 border px-4 text-[15px] transition-colors ${value === it ? "border-ink bg-ink text-paper" : "hairline text-graphite hover:border-ink"}`}>{it}</button>
        ))}
      </div>
    </div>
  );
}

export default function SystemsExplorer() {
  const [usage, setUsage] = useState<(typeof USAGE)[number]>("전체");
  const [mo, setMo] = useState<(typeof MOTION)[number]>("전체");
  const list = useMemo(
    () => products.filter((p) =>
      (usage === "전체" || p.usage.includes(usage as never)) &&
      (mo === "전체" || p.motion === mo)),
    [usage, mo],
  );
  return (
    <>
      <div className="space-y-4 border-y hairline py-8">
        <Group label="용도" items={USAGE} value={usage} onChange={setUsage} />
        <Group label="동작" items={MOTION} value={mo} onChange={setMo} />
      </div>
      <p className="mt-6 text-[15px] text-stone">도어 <span className="num text-ink">{list.length}</span>개</p>
      <div className="mt-6 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <Link href={`/systems/${p.slug}`} className="group block">
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-paper-2">
                  <DoorArt kind={p.door} open={0.25} className="h-[70%] transition-transform duration-700 ease-[var(--ease-door)] group-hover:scale-[1.04]" />
                  {p.main && <span className="eyebrow absolute left-4 top-4 bg-mountain px-2 py-1 text-[12px] text-paper">Main</span>}
                  {/* hover panel slides up like a door */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink p-5 text-paper transition-transform duration-500 ease-[var(--ease-door)] group-hover:translate-y-0">
                    <p className="text-[15px] leading-relaxed text-paper/70">{p.summary}</p>
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[20px] font-semibold">{p.name}</h3>
                    <p className="mt-1 text-[15px] text-stone">{p.model}</p>
                    <p className="mt-3 text-[15px] text-graphite">{p.use}</p>
                  </div>
                  <Arrow className="mt-2" />
                </div>
              </Link>
              <div className="mt-4 flex flex-wrap gap-2">
                {["카탈로그", "도면", "시공 설명서"].map((d, i) => (
                  <Link key={d} href={`/downloads/${["catalog", "cad", "manual"][i]}`} className="border hairline px-3 py-1.5 text-[14px] text-graphite hover:border-ink hover:text-ink">↓ {d}</Link>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {list.length === 0 && <p className="py-20 text-center text-stone">조건에 맞는 도어가 없습니다. 용도나 동작을 [전체]로 바꿔 보세요.</p>}
    </>
  );
}
