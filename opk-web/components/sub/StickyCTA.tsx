"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** 상세 페이지 하단 고정 알약 — 첫 화면을 지나면 나타남 (데스크톱). 모바일은 레이아웃의 견적 문의 바 사용 */
export default function StickyCTA({ href, label, cta }: { href: string; label: string; cta: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight - 900; // 하단 상담 배너 근처에서는 숨김
      setShow(window.scrollY > 700 && window.scrollY < end);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 md:block">
          <div className="flex items-center gap-5 rounded-full bg-white/80 py-2 pl-6 pr-2 shadow-[0_20px_40px_-16px_rgba(0,23,51,.3),inset_0_0_0_1px_rgba(0,23,51,.06)] backdrop-blur-xl">
            <span className="text-[16px] font-semibold text-[#191f28]">{label}</span>
            <Link href={href} className="flex h-11 items-center gap-2 rounded-full bg-[#191f28] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-black">{cta}</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
