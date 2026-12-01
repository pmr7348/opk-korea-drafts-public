import Link from "next/link";
import { contact, enterpriseNav, nav, TAGLINE, TBA } from "@/content/site";

export default function Footer() {
  return (
    <footer className="sf">
      <div className="wrap">
        <div className="sf-top">
          <div>
            <Link href="/" className="sf-logo" aria-label="OPK 홈">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-light.png" alt="OPK" />
            </Link>
            <p className="sf-tag">{TAGLINE}</p>
          </div>
          <div className="sf-cols">
            {nav.map((g) => (
              <div key={g.href}>
                <h4>{g.label}</h4>
                <ul>
                  {g.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4>엔터프라이즈</h4>
              <ul>
                {enterpriseNav.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href}>{e.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="sf-bot">
          <dl className="sf-info">
            <div><dt>상호</dt><dd>{contact.corp}</dd></div>
            <div><dt>대표</dt><dd>{TBA}</dd></div>
            <div><dt>사업자등록번호</dt><dd>{TBA}</dd></div>
            <div><dt>주소</dt><dd>{TBA}</dd></div>
            <div><dt>상담</dt><dd>{contact.hours}</dd></div>
          </dl>
          <p className="sf-legal">
            <Link href="/privacy">개인정보처리방침</Link>
          </p>
        </div>
        <p className="sf-copy">© 2026 OPK Korea. All rights reserved.</p>
      </div>
    </footer>
  );
}
