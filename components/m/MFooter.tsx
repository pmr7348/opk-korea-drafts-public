import Link from "next/link";
import { contact, showroom, TBA } from "@/content/site";
import { SECTIONS } from "./sections";
import { MArrows } from "./MLines";

/**
 * 푸터 (Mars Branding 참고) — 위: 검정 판 위 큰 흰 「상담 신청」(밑줄). 아래: 화면 끝까지 초록 판 —
 * 왼쪽 큰 메뉴 목록, 오른쪽 ↗ 큰 상자 · 회사 정보 상자, 큰 글자 연락 줄, 세 칸 바로가기, 맨 아래 작은 글.
 */
export default function MFooter() {
  return (
    <>
      <section className="mf-cta" aria-label="상담 신청">
        <MArrows />
        <Link href="/showroom/consult" aria-label="상담 신청">
          Book a visit
        </Link>
      </section>
      <footer className="mf">
        <div className="mf-top">
          <nav aria-label="사이트 메뉴">
            <p className="ms-k">NAVIGATION</p>
            <ul className="mf-nav">
              {SECTIONS.map((s) => (
                <li key={s.key}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="mf-nav mf-nav-sub">
              <li>
                <Link href="/doors">문 방식 전체</Link>
              </li>
              <li>
                <Link href="/enterprise/resources">자료실</Link>
              </li>
            </ul>
          </nav>
          <div className="mf-side">
            <Link href="/showroom/consult" className="mf-big">
              <span className="mf-big-a" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M4 12L12 4M5 4h7v7" />
                </svg>
              </span>
              <span className="mf-big-t">
                쇼룸 방문 ·<br />
                상담 신청
              </span>
            </Link>
            <dl className="mf-info">
              <div><dt>상호</dt><dd>{contact.corp}</dd></div>
              <div><dt>대표</dt><dd>{TBA}</dd></div>
              <div><dt>사업자등록번호</dt><dd>{TBA}</dd></div>
              <div><dt>쇼룸</dt><dd>{showroom.name} · {showroom.status}</dd></div>
            </dl>
          </div>
        </div>
        <div className="mf-row">
          <span>상담 : {contact.hours}</span>
          <span>{contact.email ?? "OPK KOREA"}</span>
        </div>
        <div className="mf-row mf-row3">
          <Link href="/showroom">파주 쇼룸</Link>
          <Link href="/enterprise/contact">파트너 문의</Link>
          <Link href="/brand/care">끝까지 책임</Link>
        </div>
        <div className="mf-legal">
          <Link href="/privacy">개인정보처리방침</Link>
          <span>© 2026 OPK Korea</span>
        </div>
      </footer>
    </>
  );
}
