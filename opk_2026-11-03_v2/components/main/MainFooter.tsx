"use client";

import Link from "next/link";
import { contact, enterpriseNav, nav, TBA } from "@/content/site";

/**
 * 푸터 — 메인 컨셉(2026-11-03 v2): 먹색 판 · 큰 한국어 한 줄 · 로고 「o」 · 로고 초록 포인트.
 *  위: 왼쪽 큰 문장 + 상담 버튼 / 오른쪽 상담 · 주소 정보
 *  가운데: 메뉴 네 묶음
 *  아래: 화면 폭 가득한 opk 로고(k 반원 초록) · 저작권 줄 · 맨 위로
 * 예전(추적 카메라 [END] 띠)은 git 기록에.
 */
export default function MainFooter() {
  const groups = [...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }];
  const toTop = () => {
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (l) l.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="ft">
      <div className="ft-top">
        <div className="ft-say">
          <p className="ft-k">
            <i className="o-ring" aria-hidden="true" /> OPK Korea — Since 1996
          </p>
          <p className="ft-big">
            한 번 달면,
            <br />
            더는 신경 쓰지 않는 문.
          </p>
          <div className="ft-acts">
            <Link href="/showroom/consult" className="ft-btn ft-btn-g">
              쇼룸 방문 · 상담 신청 <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/showroom" className="ft-btn">
              파주 쇼룸 안내 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <dl className="ft-info">
          <div>
            <dt>상담</dt>
            <dd>{contact.hours}</dd>
          </div>
          <div>
            <dt>쇼룸</dt>
            <dd>경기 파주 · 직영</dd>
          </div>
          <div>
            <dt>상호</dt>
            <dd>{contact.corp}</dd>
          </div>
          <div>
            <dt>대표</dt>
            <dd>{TBA}</dd>
          </div>
          <div>
            <dt>사업자등록번호</dt>
            <dd>{TBA}</dd>
          </div>
          <div>
            <dt>주소</dt>
            <dd>{TBA}</dd>
          </div>
        </dl>
      </div>

      <nav className="ft-nav" aria-label="사이트 메뉴">
        {groups.map((g, gi) => (
          <div key={g.href}>
            <Link href={g.href} className="ft-g">
              <span>{String(gi + 1).padStart(2, "0")}</span> {g.label}
            </Link>
            <ul>
              {g.children.map((c) => (
                <li key={c.href + c.label}>
                  <Link href={c.href}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="ft-mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/opk-logo-white.svg?v=g" alt="" />
        <p className="ft-mark-en">
          Open slowly.
          <br />
          Close softly.
        </p>
      </div>

      <div className="ft-legal">
        <Link href="/privacy">개인정보처리방침</Link>
        <span>© 2026 OPK Korea. All rights reserved.</span>
        <button type="button" className="ft-top-btn" onClick={toTop}>
          <i className="o-ring" aria-hidden="true" /> 맨 위로
        </button>
      </div>
    </footer>
  );
}
