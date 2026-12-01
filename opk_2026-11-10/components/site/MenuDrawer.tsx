"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, enterpriseNav, liveMethods, nav, TAGLINE } from "@/content/site";

/* 11-20 QA: 도어 하위 = PC 메가 메뉴(CHeader DOOR_VIEWS · DOOR_HELP)와 같은 내용 — 예전엔 「도어 전체 보기 + 방식 8」뿐이라
 * 휴대폰에서는 공간 · 디자인 느낌 목록, 맞는 문 찾기, 디자인 비교로 갈 길이 없었음. head 줄은 링크 없는 회색 묶음 이름 */
type Sub = { label: string; href: string; head?: boolean };
// 11-26 a-2: PC 도어 메뉴와 같게 — 중문 종류 8개만(공간 · 디자인 느낌 묶음과 「중문 종류」 이름표 뺌, 공간 · 느낌은 목록 안에서 고름). 항목은 중문 종류 목록(/doors/all)에 그 종류가 걸린 채로
const DOOR_CHILDREN: Sub[] = [
  { label: "도어 전체 보기", href: "/doors" },
  ...liveMethods.map((m) => ({ label: m.name.replace(/s*도어$/, ""), href: `/doors/all?method=${m.slug}` })),
  { label: "고르기 도움", href: "#h-help", head: true },
  { label: "디자인 전체 보기", href: "/doors/all" },
  { label: "맞는 문 찾기", href: "/doors#finder" },
  { label: "디자인 비교", href: "/doors/compare" },
];

/** 전체 메뉴 — 화면을 덮는 큰 글씨 메뉴. 항목에 올리면 오른쪽에 하위 메뉴 · 번호 · 한 줄 소개 */
const BAND_TOTAL = 620 + 80 * 2; // 띠 3줄이 다 덮는 시간 (PageTransition과 같음)

const groups = [
  { en: "Doors", ko: "도어", href: "/doors", line: "종류로 고르는 맞춤 중문", img: "/media/generated/sliding-wide.webp", children: DOOR_CHILDREN as Sub[] },
  { en: "Brand", ko: "브랜드", href: "/brand", line: "1996년부터, 보이지 않는 곳까지", img: "/media/generated/history-craft.webp", children: nav[1].children },
  { en: "Showroom", ko: "쇼룸", href: "/showroom", line: "직접 밀어 보고 고르는 곳", img: "/media/generated/showroom-try.webp", children: nav[2].children },
  { en: "Enterprise", ko: "엔터프라이즈", href: "/enterprise", line: "문 브랜드, 제작 공장, 시공 기사를 위한 페이지", img: "/media/generated/ent-builder.webp", children: enterpriseNav },
];

export default function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const path = usePathname() ?? "/";
  // 11-20 QA: 메뉴를 열면 지금 있는 묶음이 펼쳐지게(예전엔 어디서 열든 도어) · 엔터프라이즈에선 아래 행동도 「파트너 문의」
  const here = path.startsWith("/enterprise") ? 3 : path.startsWith("/showroom") ? 2 : path.startsWith("/brand") ? 1 : 0;
  const isEnt = here === 3;
  const [active, setActive] = useState(here);
  // 11-16: 하위 메뉴가 고른 줄 바로 아래 열림 → 줄이 움직여도 커서가 엉뚱한 줄을 고르지 않게 잠깐 머문 뒤에 바꿈
  const intent = useRef(0);
  const hoverPick = (i: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => setActive(i), 140);
  };
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [ready, setReady] = useState(false); // 띠가 다 덮은 뒤 내용 표시
  const [closing, setClosing] = useState(false);

  // 닫기 — 내용이 사라진 뒤 띠 3줄이 계단식으로 걷힘
  const close = () => {
    if (closing) return;
    setReady(false);
    setClosing(true);
    window.setTimeout(onClose, 260 + BAND_TOTAL);
  };

  // 메뉴 안 링크를 누르면 글자가 아래로 스르르 내려가며 사라진다. 페이지가 바뀌면 메뉴가 닫힌다.
  const onLinkClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) {
      onClose();
      // 11-20 QA: 지금 보는 페이지 항목 — 메뉴만 닫히면 「안 눌렸다」로 보여서 같은 주소면 맨 위로
      if (url.search === location.search && !url.hash) window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setLeaving(true);
    window.setTimeout(onClose, 3000); // 이동이 안 되면 그냥 닫기
  };

  useEffect(() => {
    if (!open) {
      setShown(false);
      setLeaving(false);
      setReady(false);
      setClosing(false);
      return;
    }
    setActive(here); // 11-20 QA: 열 때마다 지금 있는 묶음
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let t = requestAnimationFrame(() => (t = requestAnimationFrame(() => setShown(true))));
    const r = window.setTimeout(() => setReady(true), BAND_TOTAL - 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      window.clearTimeout(r);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const g = groups[Math.max(active, 0)];

  return (
    <div
      className={`fm${shown ? " in" : ""}${ready ? " ready" : ""}${leaving ? " out" : ""}${closing ? " closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="전체 메뉴"
      onClickCapture={onLinkClick}
    >
      {/* 열릴 때 — 페이지 전환과 같은 검정 띠 3줄이 계단처럼 덮는다 */}
      <div className="fm-bands" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ top: `${i * 33.334}%`, transitionDelay: `${(2 - i) * 80}ms` }} />
        ))}
      </div>
      {/* 11-16: 2분할 — 왼쪽 반은 큰 사진(예전 전체 메뉴처럼, 올린 항목 사진으로 겹쳐 바뀜), 오른쪽 반은 메뉴 */}
      <figure className="fm-pic" aria-hidden="true">
        {groups.map((x, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={x.href} src={x.img} alt="" className={i === active ? "on" : undefined} />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fm-pic-logo" src="/media/opk-system-logo-white.svg" alt="" />
      </figure>
      <div className="fm-top">
        <Link href="/" className="fm-logo" aria-label="OPK 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-system-logo-white.svg" alt="OPK SYSTEM" />
        </Link>
        <button className="fm-close" onClick={close} aria-label="메뉴 닫기">
          <i aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </i>
        </button>
      </div>

      <div className="fm-body">
        <ul className="fm-list">
          {groups.map((x, i) => (
            <li key={x.href} style={{ ["--i" as string]: i }} className={i === active ? "on" : ""}>
              <Link href={x.href} onMouseEnter={() => hoverPick(i)} onMouseLeave={() => window.clearTimeout(intent.current)} onFocus={() => setActive(i)} aria-label={`${x.en} ${x.ko}`}>
                <span className="fm-line-in">
                <span className="fm-arrow" aria-hidden="true">→</span>
                <span className="fm-en" aria-hidden="true">
                  {/* 글자마다 자기 축으로, 동시에 뒤집힌다 */}
                  {Array.from(x.en.toUpperCase()).map((ch, k) => (
                    <span key={k} className="fm-flip">
                      {ch}
                    </span>
                  ))}
                </span>
                <span className="fm-ko">{x.ko}</span>
                </span>
              </Link>
              {/* 11-19: 휴대폰은 올리기(hover)가 없어서 — 오른쪽 + 버튼으로 하위 메뉴 열고 닫기(PC 에선 숨김) */}
              <button type="button" className="fm-acc" aria-expanded={i === active} aria-label={`${x.ko} 하위 메뉴 ${i === active ? "닫기" : "열기"}`} onClick={() => setActive(i === active ? -1 : i)}>
                <i aria-hidden="true" />
              </button>
              {/* 11-16: 높이를 0fr → 1fr 로 부드럽게 여는 틀 */}
              <div className="fm-sub-wrap">
              <ul className="fm-sub-m" aria-hidden={i !== active}>
                {x.children.map((c, k) =>
                  (c as Sub).head ? (
                    <li key={c.href} className="fm-sub-h" style={{ ["--k" as string]: k }} aria-hidden="true">
                      {c.label}
                    </li>
                  ) : (
                    <li key={c.href + c.label} style={{ ["--k" as string]: k }}>
                      <Link href={c.href} aria-current={c.href === path ? "page" : undefined}>
                        {c.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              </div>
            </li>
          ))}
        </ul>

        <aside className="fm-side" aria-live="polite">
          <p className="fm-line">{g.line}</p>
          <ul className="fm-sub" key={g.href}>
            {g.children.map((c) => (
              <li key={c.href + c.label}>
                <Link href={c.href}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* 번호는 숫자 띠가 스르륵 굴러가며 바뀐다 (01 → 03) */}
          <p className="fm-num" aria-label={String(active + 1).padStart(2, "0")}>
            {String(active + 1)
              .padStart(2, "0")
              .split("")
              .map((d, k) => (
                <span key={k} className="fm-digit" aria-hidden="true">
                  <span className="fm-strip" style={{ transform: `translateY(${-Number(d) * 10}%)`, transitionDelay: `${k * 60}ms` }}>
                    {"0123456789".split("").map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                </span>
              ))}
          </p>
        </aside>
      </div>

      <div className="fm-bot">
        <span>{TAGLINE}</span>
        <Link href={isEnt ? "/enterprise/contact" : "/showroom/consult"} className="fm-cta">
          {isEnt ? "파트너 문의" : "상담 신청"}
        </Link>
        <span>담당자 연락 {contact.hours}</span> {/* (가) PH-007 */}
      </div>
    </div>
  );
}
