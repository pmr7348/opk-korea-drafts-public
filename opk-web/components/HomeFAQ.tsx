"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "./ui";
import HeadingReveal from "./HeadingReveal";
import { FAQ_CATS, faqs, type FaqCat } from "@/content/faq";
import { contact } from "@/content/company";

/**
 * 홈 마지막 '자주 묻는 질문' — 분류 탭(전체 · 제품 · 시공 · 납품 · 거래) + 눌러서 펼치는 목록.
 * 왼쪽: 제목 + 답이 없을 때 전화 · 견적 문의. 오른쪽: 탭 + 질문 목록.
 * 질문 · 답변은 content/faq.ts 에서 가져옴.
 */
const TOSS = [0.37, 0.31, 0, 1] as const;
type Tab = "전체" | FaqCat;

function Item({ q, a, link, open, onToggle }: { q: string; a: string; link?: { href: string; label: string }; open: boolean; onToggle: () => void }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <li className="border-b border-line">
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-semibold tracking-[-0.02em] text-ink md:py-7 md:text-[20px]">
          <span className="flex gap-3"><span className="text-[#00523c]" aria-hidden>Q</span>{q}</span>
          <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 text-[#8b95a1] transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden>
            <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} role="region" className="overflow-hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: TOSS }}>
            <div className="pb-7 pl-7 pr-4 md:pr-11">
              <p className="text-[16px] leading-[1.75] text-graphite md:text-[17px]">{a}</p>
              {link && (
                <Link href={link.href} className="mt-3 inline-flex items-center gap-1 text-[15px] font-semibold text-[#00523c] hover:underline">
                  {link.label}
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function HomeFAQ() {
  const [tab, setTab] = useState<Tab>("전체");
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  const list = tab === "전체" ? faqs : faqs.filter((f) => f.cat === tab);
  const tabs: Tab[] = ["전체", ...FAQ_CATS];

  return (
    <section className="bg-paper py-24 md:py-36" aria-label="자주 묻는 질문">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 왼쪽 — 제목 + 답이 없을 때 */}
          <div className="lg:col-span-4">
            <p className="text-[15px] font-semibold text-[#00523c]">FAQ</p>
            <HeadingReveal as="h2" className="mt-3 text-[28px] font-semibold leading-[1.35] tracking-[-0.035em] text-ink md:text-[40px]"
              lines={["자주 묻는 질문"]} />
            <p className="mt-4 text-[16px] leading-[1.7] text-graphite md:text-[18px]">처음 거래하는 업체가 가장 많이 묻는 것을 모았습니다.</p>

            <div className="mt-10 hidden rounded-[20px] bg-paper-2 p-7 lg:block">
              <p className="text-[17px] font-semibold text-ink">찾는 답이 없나요?</p>
              <p className="mt-1.5 text-[15px] text-[#8b95a1]">현장 상황을 알려 주시면 담당자가 바로 안내합니다.</p>
              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="mt-5 block text-[26px] font-bold tracking-[-0.03em] text-ink tabular-nums">{contact.phone}</a>
              )}
              {contact.hours && <p className="mt-1 text-[14px] text-[#8b95a1]">{contact.hours}</p>}
              <Link href="/quote" className="mt-6 flex h-12 items-center justify-center gap-2 rounded-[14px] bg-[#191f28]/[0.06] text-[16px] font-semibold text-ink transition-colors hover:bg-[#191f28]/[0.1]">
                견적 문의
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </Link>
            </div>
          </div>

          {/* 오른쪽 — 분류 탭 + 질문 목록 */}
          <div className="lg:col-span-8">
            <div role="tablist" aria-label="질문 분류" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
              {tabs.map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                  className={`h-10 shrink-0 rounded-full px-4 text-[15px] font-semibold transition-colors ${tab === t ? "bg-[#191f28] text-white" : "bg-paper-2 text-[#4e5968] hover:bg-paper-3"}`}>
                  {t}
                </button>
              ))}
            </div>
            <ul className="mt-6 border-t border-ink">
              {list.map((f) => (
                <Item key={f.q} {...f} open={open === f.q} onToggle={() => setOpen((o) => (o === f.q ? null : f.q))} />
              ))}
            </ul>

            {/* 모바일 — 답이 없을 때 */}
            <div className="mt-10 rounded-[20px] bg-paper-2 p-6 lg:hidden">
              <p className="text-[17px] font-semibold text-ink">찾는 답이 없나요?</p>
              <p className="mt-1.5 text-[15px] text-[#8b95a1]">현장 상황을 알려 주시면 담당자가 바로 안내합니다.</p>
              <Link href="/quote" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-[14px] bg-[#191f28]/[0.06] text-[16px] font-semibold text-ink">
                견적 문의
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
