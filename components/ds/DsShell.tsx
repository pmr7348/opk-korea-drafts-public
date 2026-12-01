"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DS_SECTIONS, dsFlat, dsPage, dsSectionOf } from "@/content/ds/nav";
import DsToc from "./DsToc";
import DsSearch from "./DsSearch";

/**
 * OPK 디자인 시스템 문서 틀 — 위 막대(로고 · 섹션 탭 · 웹사이트) / 왼쪽 메뉴(섹션 안 페이지) / 본문 / 오른쪽 「이 페이지」 목차
 * 본문 아래: 마지막 수정일 · 이전 / 다음. 폰(≤1000)은 왼쪽 메뉴를 서랍으로, 목차는 숨김
 */
export default function DsShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/ds";
  // 부품 상세의 「코드」 탭(/ds/components/x/code)은 그 부품 페이지와 같은 자리로 본다
  const base = path.replace(/\/code$/, "");
  const sec = dsSectionOf(base);
  const cur = dsPage(base);
  const i = dsFlat.findIndex((p) => p.href === base);
  const prev = i > 0 ? dsFlat[i - 1] : null;
  const next = i >= 0 && i < dsFlat.length - 1 ? dsFlat[i + 1] : null;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // 11-24 시각 QA: 폰 위 막대에서 지금 탭(컴포넌트)이 오른쪽 밖에 숨던 것 → 보이게 밀어 줌
  useEffect(() => {
    document.querySelector<HTMLElement>(".ds-tabs a[aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [sec.key]);

  // 왼쪽 메뉴 — group 이 바뀌는 곳에 작은 소제목
  let lastGroup = "";
  return (
    <div className="ds">
      <a href="#ds-main" className="ds-skip">
        본문으로 건너뛰기
      </a>
      <header className="ds-top">
        <button type="button" className="ds-menu-btn" aria-expanded={open} aria-controls="ds-side" onClick={() => setOpen((v) => !v)}>
          <span aria-hidden="true" />
          <span className="ds-sr">메뉴</span>
        </button>
        <Link href="/ds" className="ds-logo" aria-label="OPK 디자인 시스템 처음으로">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="" />
          <span>Design System</span>
        </Link>
        <nav className="ds-tabs" aria-label="문서 섹션">
          {DS_SECTIONS.map((s) => (
            <Link key={s.key} href={s.href} aria-current={s.key === sec.key ? "true" : undefined}>
              {s.title}
            </Link>
          ))}
        </nav>
        <DsSearch />
        <Link href="/" className="ds-site">
          웹사이트 <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="ds-body">
        <aside id="ds-side" className={`ds-side${open ? " open" : ""}`} aria-label={`${sec.title} 페이지`}>
          <p className="ds-side-k">{sec.en}</p>
          <ul>
            {sec.pages.map((p) => {
              const g = p.group && p.group !== lastGroup ? p.group : null;
              if (p.group) lastGroup = p.group;
              return (
                <li key={p.href}>
                  {g && <p className="ds-side-g">{g}</p>}
                  {p.ready ? (
                    <Link href={p.href} aria-current={p.href === base ? "page" : undefined}>
                      {p.title}
                    </Link>
                  ) : (
                    <span className="ds-side-soon">
                      {p.title}
                      <em>준비 중</em>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
        {open && <button type="button" className="ds-dim" aria-label="메뉴 닫기" onClick={() => setOpen(false)} />}

        <main id="ds-main" className="ds-main">
          <article className="ds-article">{children}</article>
          <footer className="ds-foot">
            {cur?.updated && <p className="ds-updated">마지막 수정 {cur.updated}</p>}
            <nav className="ds-pager" aria-label="이전 / 다음 문서">
              {prev ? (
                <Link href={prev.href} className="prev">
                  <small>이전 / {prev.section}</small>
                  <b>{prev.title}</b>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={next.href} className="next">
                  <small>다음 / {next.section}</small>
                  <b>{next.title}</b>
                </Link>
              )}
            </nav>
            <div className="ds-sign">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-dark.png" alt="OPK" width={56} height={31} />
              <p>
                <b>Doors that move quietly</b>
                <span>OPK Korea / Since 1996</span>
              </p>
              <small>OPK 코리아 디자인 시스템 / 이름은 OPK, 엔진은 SEED</small>
            </div>
          </footer>
        </main>

        <DsToc key={path} />
      </div>
    </div>
  );
}
