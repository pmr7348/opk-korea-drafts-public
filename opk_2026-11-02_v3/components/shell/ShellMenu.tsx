"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LangSwitch from "./LangSwitch";

const ITEMS = [
  { en: "Doors", kr: "문 방식", href: "/doors" },
  { en: "Brand", kr: "OPK 이야기", href: "/brand" },
  { en: "Company", kr: "회사", href: "/brand/company" },
  { en: "Care", kr: "끝까지 책임", href: "/brand/care" },
  { en: "Showroom", kr: "파주 쇼룸", href: "/showroom" },
  { en: "Enterprise", kr: "기업 · 파트너", href: "/enterprise" },
];

/**
 * 모바일 메뉴(900px 이하) — 위 막대 오른쪽 두 줄 버튼, 누르면 짙은 초록 판이 위에서 내려오며 큰 세리프 영문 메뉴 + 상담 알약.
 * 홈 · 서브 위 막대 둘 다에 들어감. 모양은 sub-shell.css(.shm)
 */
export default function ShellMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("shm-open", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.documentElement.classList.remove("shm-open");
    };
  }, [open]);
  return (
    <>
      <button type="button" className={`shm-btn${open ? " on" : ""}`} aria-expanded={open} aria-controls="shm-panel" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen((v) => !v)}>
        <i />
        <i />
      </button>
      <div id="shm-panel" className={`shm${open ? " on" : ""}`} hidden={!open}>
        <ol>
          {ITEMS.map((n, i) => (
            <li key={n.href} style={{ ["--i" as string]: i }}>
              <Link href={n.href} onClick={() => setOpen(false)}>
                <b>{n.en}</b>
                <span>{n.kr}</span>
              </Link>
            </li>
          ))}
        </ol>
        <Link href="/showroom/consult" className="shm-cta" onClick={() => setOpen(false)}>
          상담 신청 <span aria-hidden="true">→</span>
        </Link>
        <LangSwitch className="shm-lang" />
      </div>
    </>
  );
}
