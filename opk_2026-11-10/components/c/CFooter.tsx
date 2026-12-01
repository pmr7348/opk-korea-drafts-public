import Link from "next/link";
import { contact, enterpriseNav, nav } from "@/content/site";
import CFooterCta from "./CFooterCta";

/** 새 푸터 (천만문화재단 참고) — 위 큰 영문 문장 띠, 아래 회사 정보 · 메뉴 · 저작권 */
export default function CFooter() {
  return (
    <footer className="cf2">
      <div className="cf2-band">
        {/* 11-10: 마침표 로고 초록 · 화면에 들어오면 글자 사이가 닫히듯 좁혀지며 등장(data-rv → .in) */}
        <p className="cf2-en" data-rv>
          {/* 11-13: 문장마다 줄바꿈 없는 덩어리 — 등장 전 넓은 자간 때문에 줄 수가 바뀌며 아래 내용이 튀지 않게 */}
          <span className="cf2-close"><span>Open slowly<i>.</i></span> <span>Close softly<i>.</i></span></span>
        </p>
        <p className="cf2-ko">한 번 달면, 더는 신경 쓰지 않는 문</p>
        <CFooterCta />

      </div>
      <div className="cf2-bot">
        <div className="cf2-info">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-system-logo-white.svg" alt="OPK SYSTEM" className="cf2-logo" />
          <dl>
            <div><dt>상호</dt><dd>{contact.corp}</dd></div>
            {/* 11-16 「대표」 값이 정해지면 다시 */}
            {/* 11-16 「사업자등록번호」 값이 정해지면 다시 */}
            {/* 11-16 「주소」 값이 정해지면 다시 */}
            <div><dt>상담 시간</dt><dd>{contact.hours}</dd></div> {/* (가) PH-007 */}
          </dl>
        </div>
        <nav className="cf2-nav" aria-label="사이트 메뉴">
          {[...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }].map((g) => (
            <div key={g.href}>
              <Link href={g.href} className="cf2-g">{g.label}</Link>
              <ul>
                {g.children.map((c) => (
                  <li key={c.href + c.label}><Link href={c.href}>{c.label === g.label ? `${c.label} 소개` : c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="cf2-legal">
          <span className="cf2-links">
            <Link href="/privacy">개인정보처리방침</Link>
          </span>
          <span>© 2026 OPK Korea. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
