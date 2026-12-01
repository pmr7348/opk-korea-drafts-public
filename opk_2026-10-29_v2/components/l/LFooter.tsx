import Link from "next/link";
import { contact, showroom, TBA } from "@/content/site";
import { SECTIONS } from "@/components/m/sections";

/**
 * 10-29 푸터 — 원본 로고 + 한 줄 「레일」: 사이트 묶음 4개가 선 위의 정거장(점)으로 놓이고, 하위 페이지는 그 아래 작은 점 줄.
 * 맨 위 상담 줄은 「● Book a visit ——————→」 처럼 점에서 출발해 화살표까지 선이 그어진다(올리면 선이 늘어남).
 */
export default function LFooter() {
  return (
    <footer className="lf">
      <Link href="/showroom/consult" className="lf-go">
        <i className="l-dot g" aria-hidden="true" />
        <span>Book a visit to the Paju showroom</span>
        <i className="lf-go-line" aria-hidden="true" />
        <b aria-hidden="true">→</b>
      </Link>

      <nav className="lf-rail" aria-label="사이트 지도">
        <i className="lf-rail-line" aria-hidden="true" />
        {SECTIONS.map((s) => (
          <div key={s.key} className="lf-stop">
            <i className="lf-stop-dot" aria-hidden="true" />
            <Link href={s.href} className="lf-stop-t">
              {s.en}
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

      <div className="lf-bot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/opk-logo-dark.png" alt="OPK" className="lf-logo" />
        <dl className="lf-info">
          <div>
            <dt>Showroom</dt>
            <dd>
              {showroom.name} · {showroom.address} · {showroom.status}
            </dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>{contact.hours}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>
              {contact.corp} · 사업자등록번호 {TBA}
            </dd>
          </div>
        </dl>
        <p className="lf-legal l-cap">
          <span>© 2026 OPK Korea</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/enterprise/contact">Partner</Link>
          <Link href="/enterprise/resources">Resources</Link>
        </p>
      </div>
    </footer>
  );
}
