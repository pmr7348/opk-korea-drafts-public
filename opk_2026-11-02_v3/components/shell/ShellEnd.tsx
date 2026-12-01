"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { showroom } from "@/content/site";
import { isHomePath } from "./ShellChrome";

/** 서브페이지 끝 메뉴 — 홈 .sh-end 와 같은 모양(큰 세리프 영문 + 한글). 홈에서는 안 그림(홈이 자기 것을 가짐) */
export default function ShellEnd() {
  const path = usePathname();
  if (isHomePath(path)) return null;
  return (
    <div className="shs">
      <nav className="sh-end" aria-label="전체 메뉴">
        <ol>
          {[
            { en: "Doors", kr: "문 방식", href: "/doors" },
            { en: "Brand", kr: "OPK 이야기", href: "/brand" },
            { en: "Company", kr: "회사", href: "/brand/company" },
            { en: "Care", kr: "끝까지 책임", href: "/brand/care" },
            { en: "Showroom", kr: "파주 쇼룸", href: "/showroom" },
            { en: "Enterprise", kr: "기업 · 파트너", href: "/enterprise" },
            { en: "Contact", kr: "상담 신청", href: "/showroom/consult" },
          ].map((n) => (
            <li key={n.href}>
              <Link href={n.href}>
                <b>{n.en}</b>
                <span>{n.kr}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="sh-end-r">
          <p>{showroom.address}</p>
          <p className="big">OPK 코리아</p>
          <p className="en">Since 1996 — the parts that keep everyday motion quiet.</p>
        </div>
        <p className="sh-end-b">
          <span>Copyright © 2026 (주)오피케이코리아 All Rights Reserved.</span>
          <Link href="/privacy">개인정보처리방침</Link>
        </p>
      </nav>
    </div>
  );
}
