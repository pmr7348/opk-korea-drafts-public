import Link from "next/link";
import { SubCta } from "./SubBtn";

/**
 * 서브페이지 머리 — 왼쪽 정렬 큰 한글 제목 · 모노 라벨 · 알약 버튼 (모양은 sub-tone.css · sub-grid.css · sub-shell.css):
 *  가운데 정렬: 「( OPK KOREA — 영문 )」 → 화면 폭 크롬 영문(글자마다 올라옴) → 한글 제목 → 설명 + 상담 링크
 *  정보 줄(meta)은 「운영_예약제」처럼 밑줄로 이은 대문자 칸 + 위 가는 선. 아래 「SCROLL」
 */
export type SubTab = { label: string; href: string };

export default function SubHead({
  crumbs,
  tabs,
  current,
  en,
  title,
  desc,
  meta,
}: {
  crumbs: SubTab[];
  tabs?: SubTab[];
  current: string;
  en: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  meta?: { k: string; v: React.ReactNode }[];
  img?: string;
}) {
  const big = en.toUpperCase();
  return (
    <header className="sm-head">
      {/* 홈 첫 화면처럼 종이 위 옅은 도면 모눈 · 네 귀 좌표 (sub-tone.css) */}
      <i className="sm-grid" aria-hidden="true" />
      <div className="sm-top" data-rv>
        <nav className="sm-crumbs" aria-label="현재 위치">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <Link key={c.href + c.label} href={c.href} aria-current={c.href === current ? "page" : undefined}>
              {c.label}
            </Link>
          ))}
        </nav>
        {tabs && (
          <nav className="sm-tabs" aria-label="같은 묶음 페이지">
            {tabs.map((t, i) => {
              const on = t.href === current;
              return (
                <Link key={t.href + t.label} href={t.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
                  <em>{String(i + 1).padStart(2, "0")}</em> {t.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      <div className="sm-center">
        <p className="sm-cap" data-rv>
          ( OPK KOREA — <span data-fx-sc>{en}</span> )
        </p>
        <p className="sm-big" aria-hidden="true" style={{ ["--n" as string]: big.length }}>
          {big.split("").map((ch, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <h1 className="sm-h1" data-rv style={{ ["--d" as string]: ".25s" }}>
          <span className="shs-k">{title}</span>
          <span className="shs-en">{en}</span>
        </h1>
        {desc && (
          <p className="sm-desc" data-rv style={{ ["--d" as string]: ".35s" }}>
            {desc}
          </p>
        )}
        <div className="sm-cta" data-rv style={{ ["--d" as string]: ".45s" }}>
          <SubCta href="/showroom/consult">상담 신청</SubCta>
        </div>
      </div>

      {meta && (
        <dl className="sm-meta">
          {meta.map((m, i) => (
            <div key={m.k} data-rv style={{ ["--d" as string]: `${0.5 + i * 0.07}s` }}>
              <dt data-fx-sc>{m.k}</dt>
              <dd>
                <i aria-hidden="true">_</i>
                {m.v}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <span className="sm-down" aria-hidden="true">
        <svg viewBox="0 0 5 3">
          <path d="M0 0h1v1H0zM4 0h1v1H4zM1 1h1v1H1zM3 1h1v1H3zM2 2h1v1H2z" />
        </svg>
        SCROLL
      </span>
    </header>
  );
}
