import Header from "@/components/Header";
import HeroHardware from "@/components/HeroHardware";
import Applications, { Arrow } from "@/components/Applications";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import { PhoneIcon } from "@/components/Header";
import { site } from "@/lib/site";
import t from "@/messages/ko";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. 히어로 — 하드웨어가 주인공 */}
        <HeroHardware />

        {/* 2. 시스템 구성 */}
        <section className="section system" aria-labelledby="system-title">
          <div className="container">
            <p className="eyebrow reveal">{t.system.eyebrow}</p>
            <h2 id="system-title" className="h2 reveal">
              {t.system.title}
            </h2>
            <ol className="parts">
              {t.system.parts.map((part, i) => (
                <li key={part.t} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="part-ring" aria-hidden="true">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <strong>{part.t}</strong>
                  <span>{part.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. 하나의 시스템, 여덟 가지 적용 방식 */}
        <Applications />

        {/* 4. 기술 요약 + 성능 숫자 */}
        <section className="section tech" aria-labelledby="tech-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow reveal">{t.tech.eyebrow}</p>
                <h2 id="tech-title" className="h2 reveal">
                  {t.tech.title}
                </h2>
              </div>
              <a href="/technology" className="btn btn-ghost reveal">
                {t.tech.cta} <Arrow />
              </a>
            </div>

            <ul className="tech-list">
              {t.tech.items.map((it, i) => (
                <li key={it.t} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="tech-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                </li>
              ))}
            </ul>

            <Stats />
            <p className="source">{t.tech.source}</p>
          </div>
        </section>

        {/* 5. 회사 신뢰 (대기업 우선) */}
        <section className="section company" aria-labelledby="company-title">
          <div className="container company-grid">
            <div>
              <p className="eyebrow reveal">{t.company.eyebrow}</p>
              <h2 id="company-title" className="h2 reveal">
                {t.company.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="lead reveal">{t.company.body}</p>
              <a href="/company" className="btn btn-dark reveal">
                {t.company.cta} <Arrow />
              </a>
            </div>
            <ul className="facts">
              {t.company.facts.map((f, i) => (
                <li key={f.t} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="fact-k">{f.k}</span>
                  <strong>{f.t}</strong>
                  <span>{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. 쇼룸 + 자료실 */}
        <section className="section split" aria-label="쇼룸과 자료실">
          <div className="container split-grid">
            <div className="showroom reveal">
              <div className="showroom-ring" aria-hidden="true">
                <span>PAJU</span>
                <em>2026.12</em>
              </div>
              <p className="eyebrow">{t.showroom.eyebrow}</p>
              <h2 className="h3">{t.showroom.title}</h2>
              <p>{t.showroom.body}</p>
              <dl className="meta">
                {t.showroom.meta.map((m) => (
                  <div key={m.t}>
                    <dt>{m.t}</dt>
                    <dd>{m.d}</dd>
                  </div>
                ))}
              </dl>
              <a href="/showroom" className="btn btn-primary">
                {t.showroom.cta} <Arrow />
              </a>
            </div>

            <div className="resources reveal">
              <p className="eyebrow">{t.resources.eyebrow}</p>
              <h2 className="h3">{t.resources.title}</h2>
              <ul className="res-list">
                {t.resources.items.map((r) => (
                  <li key={r.t}>
                    <a href="/resources">
                      <span>
                        <strong>{r.t}</strong>
                        <em>{r.d}</em>
                      </span>
                      <span className="res-action">
                        {r.a} <DownloadIcon />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href="/resources" className="text-link">
                {t.resources.cta} <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* 7. 문의 — 전화가 가장 크게 */}
        <section className="section contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <p className="eyebrow reveal">{t.contact.eyebrow}</p>
            <h2 id="contact-title" className="h2 reveal">
              {t.contact.title}
            </h2>
            <p className="lead reveal">{t.contact.body}</p>

            <a href={site.phoneHref} className="contact-phone reveal">
              <PhoneIcon />
              {site.phone}
            </a>
            <p className="contact-hours reveal">{site.hours}</p>

            <div className="contact-actions reveal">
              <a href="/contact" className="btn btn-primary btn-lg">
                {t.contact.quote} <Arrow />
              </a>
              <a href={site.kakaoUrl} className="btn btn-ghost btn-lg">
                {t.contact.kakao}
              </a>
              <a href="/contact?type=corporate" className="btn btn-ghost btn-lg">
                {t.contact.corp}
              </a>
            </div>
            <p className="contact-note reveal">{t.contact.corpNote}</p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCallBar />
      <Reveal />
    </>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
