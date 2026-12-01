"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, showroom, TAGLINE } from "@/content/site";
import { SECTIONS } from "@/components/m/sections";
import LGlobe from "@/components/l/LGlobe";
import { RING_D } from "./rings";

/**
 * 홈 푸터 (10-29 PM, toss.im 푸터 결) — 위 검은 구간과 같은 검정에서 시작해 아래로 갈수록 푸른 회색 · 연보라로 밝아짐.
 * 맨 위 = 점 세계지도(LGlobe dark — 독일 OPK Europe ↔ 파주 OPK 코리아 초록 호), 윗부분이 위 검은 구간에 걸침,
 * 왼쪽 한 문장 · 오른쪽 메뉴 열 + 회사 정보. 지구본은 화면에 보일 때만 그림.
 * 10-29 PM: 서브페이지는 흰 바탕으로 끝나서 푸터도 흰 바탕 + 회색 점 지구본(.mft.light, LGlobe grey). 홈만 검정 → 초록.
 */

export default function MoFooter() {
  const light = (usePathname() ?? "/") !== "/";
  return (
    <footer className={`mft${light ? " light" : ""}`} data-tone={light ? undefined : "dark"}>
      {/* 점 세계지도(LGlobe, 이전 시안 쇼룸 지도) — 어두운 바탕용, 윗부분이 푸터 위 검은 구간에 걸침 */}
      <LGlobe dark={!light} grey={light} className="mft-map" />

      <div className="mft-in">
        <div className="mft-l">
        <p className="mft-say">
          {/* TAGLINE 「한 번 달면, 더는 신경 쓰지 않는 문」을 두 줄로 */}
          {TAGLINE.split(", ")[0]},
          <br />
          {TAGLINE.split(", ")[1]}.
        </p>
        {/* CTA — 괄호 말 결 (10-29 PM) */}
        <Link href="/showroom/consult" className="mft-cta">
          <b aria-hidden="true">(</b>
          <span>
            쇼룸 <em>방문</em> · 상담 신청
            {/* 화살표 대신 작은 고리(로고 「o」) — 올리면 돎 */}
            <svg viewBox="-1.2 -1.2 2.4 2.4" aria-hidden="true">
              <path d={RING_D} />
            </svg>
          </span>
          <b aria-hidden="true">)</b>
        </Link>
        </div>
        <div className="mft-r">
          <nav className="mft-cols" aria-label="사이트 맵">
            {SECTIONS.map((s) => (
              <div key={s.key}>
                <Link href={s.href} className="mft-h">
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
          <p className="mft-info">
            {contact.corp}
            <span>|</span>
            상담 {contact.hours}
            <br />
            {showroom.name} · {showroom.address} ({showroom.status})
          </p>
          <p className="mft-links">
            <Link href="/privacy">개인정보처리방침</Link>
            <Link href="/showroom/consult">쇼룸 방문 · 상담 신청</Link>
            <Link href="/enterprise">엔터프라이즈</Link>
          </p>
        </div>
      </div>

      <p className="mft-copy">© OPK Korea. All rights reserved.</p>
    </footer>
  );
}
