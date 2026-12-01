"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DoorMotion from "@/components/site/DoorMotion";
import { MOTION } from "@/content/motion";
import { ICONS } from "./RSpacePick";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 11-17: 홈 「같은 문도, 공간이 바뀌면 달라 보입니다」 — 스크롤 고정 단계(RSpaces) 대신 고르는 탭 (레퍼런스 opk-prototype 「우리 집 어디에 달까요?」).
 * 왼쪽: 공간 고르기(3×2) · 이름 · 설명 · 고를 때 볼 것 · 링크 · 공간 분위기 사진(작게) | 오른쪽: 그 공간 디자인 세로 카드 4장(문이 주인공 · 올리면 3D 열림). 한 화면에 들어오게.
 * 스크롤로 하나씩 넘기지 않고 궁금한 공간을 바로 눌러 본다. 폰은 목록이 가로 칩 · 카드는 가로 넘김.
 */
export type SpaceTab = {
  name: string;
  en: string;
  href: string;
  lead: string;
  tips: string[];
  img: string;
  designs: { key: string; method: string; methodName: string; title: string; mood: string; img: string; href: string }[];
};

const ICON: Record<string, React.ReactNode> = {
  거실: <><path d="M4 11V8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V11" /><path d="M3 17v-4.5a1.5 1.5 0 0 1 3 0V14h12v-1.5a1.5 1.5 0 0 1 3 0V17zM5 17v2M19 17v2" /></>,
  "방 사이": <><path d="M3 20V4h18v16" /><path d="M12 4v16M9.5 11v2M14.5 11v2" /></>,
  드레스룸: <><path d="M12 7.5a1.8 1.8 0 1 1 1.8-1.8c0 1-1.8 1.4-1.8 2.6L3.5 15h17z" /><path d="M5 18h14" /></>,
  욕실: <><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" /><path d="M6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></>,
  현관: <><path d="M5 21V3h11l3 2v16" /><path d="M13 12h1.5M3 21h18" /></>,
  주방: <><path d="M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" /><path d="M2 13h2M20 13h2M9 8c0-1.5 1-1.5 1-3M14 8c0-1.5 1-1.5 1-3" /></>,
};

export default function RSpaceTabs({ head, spaces }: { head: [string, string]; spaces: SpaceTab[] }) {
  const [k, setK] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sp = spaces[k];
  // 11-18: 오른쪽 문 카드 — 한 화면 3장 · 가로 넘김(‹ › 버튼 · 진행 막대). 공간을 바꾸면 처음부터
  const track = useRef<HTMLUListElement>(null);
  const [nav, setNav] = useState({ start: true, end: false, p: 0, w: 1 });
  const sync = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setNav({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2, p: max > 0 ? el.scrollLeft / max : 0, w: el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1 });
  };
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    // 11-19: Shift + 휠(또는 트랙패드 가로 밀기)로 카드 한 장씩 넘김 — 페이지 세로 스크롤(Lenis)로 새지 않게 여기서 막음
    let lock = 0;
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey ? e.deltaY || e.deltaX : Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
      if (!dx) return;
      e.preventDefault();
      e.stopPropagation();
      if (Math.abs(dx) < 4 || performance.now() < lock) return;
      lock = performance.now() + 420;
      slide(dx > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [k]);
  const slide = (dir: number) => {
    const el = track.current;
    const li = el?.querySelector("li");
    if (!el || !li) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    el.scrollBy({ left: dir * (li.getBoundingClientRect().width + gap), behavior: "smooth" });
  };
  const pick = (n: number) => {
    const t = (n + spaces.length) % spaces.length;
    setK(t);
    tabs.current[t]?.focus();
  };
  return (
    <section className="rsx" aria-label="공간으로 찾아보기">
      <div className="rsx-top">
        {/* 11-19: 구간 머리 통일 — 영문 초록 라벨 + 두 줄 제목 */}
        <div>
        <p className="rsx-k">BY SPACE</p>
        <h2 className="rsx-head">
          <span>{head[0]}</span>
          <b>{head[1]}</b>
        </h2>
        </div>
        {/* 11-19: 「전체 보기」 글 링크 먼저, 넘김 화살표는 맨 오른쪽 끝(아래 카드 줄 바로 위)으로 */}
        <Link className="rsx-all" href="/doors/designs?space=전체">
          공간별 디자인 전체 보기 <span aria-hidden="true">→</span>
        </Link>
        <div className="rsx-nav">
          <button type="button" onClick={() => slide(-1)} disabled={nav.start} aria-label="이전 문">
            <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
          </button>
          <button type="button" onClick={() => slide(1)} disabled={nav.end} aria-label="다음 문">
            <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </div>
      </div>

      <div className="rsx-main">
        <div className="rsx-side">
          <div className="rsx-tabs" role="tablist" aria-label="공간 고르기" aria-orientation="horizontal">
            {spaces.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`rsx-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === k}
                aria-controls="rsx-panel"
                tabIndex={i === k ? 0 : -1}
                className={i === k ? "on" : ""}
                onClick={() => setK(i)}
                onKeyDown={(e) => {
                  if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); pick(k + 1); }
                  if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); pick(k - 1); }
                }}
              >
                {/* 11-19: 공간 아이콘 버튼을 11-16 모양으로 (RSpacePick 선 아이콘 · 이름, 고르면 검정 + 초록 밑줄) */}
                <span className="rsx-ico" aria-hidden="true">{ICONS[s.name] ?? <svg viewBox="0 0 24 24">{ICON[s.name]}</svg>}</span>
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        <div className="rsx-text" key={sp.name} id="rsx-panel" role="tabpanel" aria-labelledby={`rsx-tab-${k}`}>
          <p className="rsx-en">{sp.en}</p>
          <h3>{sp.name}</h3>
          <p className="rsx-lead">{sp.lead}</p>
          <ul className="rsx-tips" aria-label="고를 때 볼 것">
            {sp.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link className="rsx-go" href={sp.href}>
            {sp.name} 문 자세히 보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
          {/* 11-19: 「OO 문 자세히 보기」 아래 공간 사진 뺌 */}
        </div>


        <div className="rsx-right">
        <ul ref={track} className="rsx-cards" key={`c-${sp.name}`} aria-label={`${sp.name}에 어울리는 디자인`}>
          {sp.designs.map((d, i) => (
            <li key={d.key} style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <Link href={d.href}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.img} alt="" loading="lazy" />
                  {MOTION[d.method] && <DoorMotion method={d.method} />}
                  <AiBadge className="rh-staged" />
                </figure>
                <p className="rsx-m">{d.methodName}</p>
                <b>{d.title}</b>
                {/* 11-19: mood(색 · 유리 설명)는 가안이라 사진과 맞지 않아 뺌 — 방식 이름만 */}
              </Link>
            </li>
          ))}
          {sp.designs.length < 3 && (
            // 디자인이 적은 공간은 빈칸 대신 상담 안내 한 칸
            <li className="rsx-more" style={{ ["--d" as string]: `${sp.designs.length * 0.06}s` }}>
              <Link href={`/showroom/consult?${new URLSearchParams({ space: sp.name })}`}>
                <span className="rsx-more-in">
                  <em>{sp.en}</em>
                  <b>
                    {sp.name}에 맞는 문,
                    <br />
                    상담으로 함께 찾아요
                  </b>
                  <span>
                    상담 신청 <i aria-hidden="true">→</i>
                  </span>
                </span>
              </Link>
            </li>
          )}
        </ul>
        <div className="rsx-bar" aria-hidden="true"><i style={{ width: `${nav.w * 100}%`, left: `${nav.p * (1 - nav.w) * 100}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
