import Link from "next/link";
import { contact, showroom } from "@/content/site";
import { SECTIONS } from "@/components/m/sections";

/**
 * 푸터 v3 (nice.co.kr 참고) — 검정 판. 격자 1~2칸: 흰 로고 · 저작권 · 파트너 문의 줄,
 * 3~4칸: 사이트 지도를 표처럼(묶음 이름 | 하위 메뉴 칸칸이), 맨 아래 줄: 회사 정보 | 개인정보처리방침.
 */
export default function GFooter() {
  return (
    <footer className="gf">
      <div className="g4 gf-top">
        <div className="gf-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-white.svg" alt="OPK" />
          <p>
            Copyright © 2026 OPK Korea.
            <br />
            All Rights Reserved.
          </p>
          <Link href="/enterprise/contact" className="gf-fam">
            PARTNER CONTACT
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </Link>
        </div>
        <nav className="gf-map" aria-label="사이트 지도">
          {SECTIONS.map((s) => (
            <div key={s.key} className="gf-row">
              <Link href={s.href} className="gf-g">
                {s.label}
              </Link>
              <ul>
                {s.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="g4 gf-bot">
        <p className="gf-info">
          <span>{contact.corp}</span>
          <span>{showroom.name} / {showroom.address}</span>
          <span>상담 {contact.hours}</span>
          <span>대표 {contact.ceo}</span>
          <span>사업자등록번호 {contact.bizNo}</span>
          <span>{contact.phone} / {contact.email}</span>
        </p>
        <p className="gf-legal">
          <Link href="/privacy">개인정보처리방침</Link>
          <Link href="/brand/care">끝까지 책임</Link>
          <Link href="/enterprise/resources">자료실</Link>
        </p>
      </div>
    </footer>
  );
}
