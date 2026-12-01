"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** 11-19 QA 16: 푸터 띠 버튼 — 엔터프라이즈(B2B) 페이지에선 「파트너 문의」, 그 밖엔 소비자 「상담 신청」 (11-19 문구 검수 04-11: 버튼 이름 통일) */
export default function CFooterCta() {
  const ent = (usePathname() ?? "").startsWith("/enterprise");
  return (
    <Link href={ent ? "/enterprise/contact" : "/showroom/consult"} className="cf2-cta">
      {ent ? "파트너 문의" : "상담 신청"} <span aria-hidden="true">→</span>
    </Link>
  );
}
