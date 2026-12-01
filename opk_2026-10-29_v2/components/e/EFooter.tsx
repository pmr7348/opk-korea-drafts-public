import Link from "next/link";
import { contact, showroom, TBA } from "@/content/site";
import { SECTIONS } from "@/components/m/sections";
import { ETitle } from "./Mix";

/**
 * v4 푸터 (thinkthingthank.com 「LET'S TALK! ( )」 참고) — 흰 바탕, 위 1px 선.
 * 아주 큰 「Let's *talk*」 + 괄호 안 상담 링크 → 아래 작은 글자 칸들(주소 · 시간 · 메뉴 · 회사) → 저작권 줄.
 */
export default function EFooter() {
  return (
    <footer className="ef">
      <Link href="/showroom/consult" className="ef-talk" aria-label="상담 신청">
        <ETitle as="p" lines={["Let’s *talk*"]} label="Let's talk" />
        <span className="ef-paren" aria-hidden="true">
          ( <span>Book a visit</span> )
        </span>
      </Link>

      <div className="ef-cols">
        <div>
          <p className="e-cap">Showroom</p>
          <p>
            {showroom.name}
            <br />
            {showroom.address}
          </p>
        </div>
        <div>
          <p className="e-cap">Hours</p>
          <p>
            {contact.hours}
            <br />
            {showroom.status}
          </p>
        </div>
        <nav aria-label="사이트 지도">
          <p className="e-cap">Index</p>
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <Link href={s.href}>{s.en}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="e-cap">Company</p>
          <p>
            {contact.corp}
            <br />
            사업자등록번호 {TBA}
          </p>
        </div>
      </div>

      <div className="ef-bot">
        <span>© 2026 OPK Korea. All rights reserved.</span>
        <span className="ef-legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/enterprise/contact">Partner contact</Link>
          <Link href="/enterprise/resources">Resources</Link>
        </span>
      </div>
    </footer>
  );
}
