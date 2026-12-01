import Link from "next/link";
import { contact, enterpriseNav, nav, TBA } from "@/content/site";

/** 새 푸터 (천만문화재단 참고) — 위 큰 영문 문장 띠, 아래 회사 정보 · 메뉴 · 저작권 */
export default function CFooter() {
  return (
    <footer className="cf2">
      <div className="cf2-band">
        <p className="cf2-en">Open slowly. Close softly.</p>
        <p className="cf2-ko">한 번 달면, 더는 신경 쓰지 않는 문 — OPK</p>
        <Link href="/showroom/consult" className="cf2-cta">
          쇼룸 방문 · 상담 신청 <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="cf2-bot">
        <div className="cf2-info">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-white.svg" alt="OPK" className="cf2-logo" />
          <dl>
            <div><dt>상호</dt><dd>{contact.corp}</dd></div>
            <div><dt>대표</dt><dd>{TBA}</dd></div>
            <div><dt>사업자등록번호</dt><dd>{TBA}</dd></div>
            <div><dt>주소</dt><dd>{TBA}</dd></div>
            <div><dt>상담</dt><dd>{contact.hours}</dd></div>
          </dl>
        </div>
        <nav className="cf2-nav" aria-label="사이트 메뉴">
          {[...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }].map((g) => (
            <div key={g.href}>
              <Link href={g.href} className="cf2-g">{g.label}</Link>
              <ul>
                {g.children.map((c) => (
                  <li key={c.href + c.label}><Link href={c.href}>{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="cf2-legal">
          <Link href="/privacy">개인정보처리방침</Link>
          <span>© 2026 OPK Korea. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
