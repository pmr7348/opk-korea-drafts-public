import Logo from "./Logo";
import { nav, site } from "@/lib/site";
import t from "@/messages/ko";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-note">{t.footer.note}</p>
        </div>
        <nav className="footer-nav" aria-label="하단 메뉴">
          {nav.map((n) => (
            <a key={n.key} href={n.href}>
              {t.nav[n.key]}
            </a>
          ))}
          <a href="/contact">{t.header.quote}</a>
        </nav>
        <div className="footer-contact">
          <small>{t.header.phoneLabel}</small>
          <a href={site.phoneHref} className="footer-phone">
            {site.phone}
          </a>
          <span>{site.hours}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        {/* TODO(PM): 대표자·사업자등록번호·주소는 확정 후 추가 */}
        <span>
          {t.footer.company}: {site.company}
        </span>
        <a href="/privacy">
          <strong>{t.footer.privacy}</strong>
        </a>
        <span>
          © {new Date().getFullYear()} {site.company}. {t.footer.rights}
        </span>
      </div>
    </footer>
  );
}
