"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Method } from "@/content/site";
import { cardImage } from "@/content/site";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * 문 방식 목록 — 「사진 보기」: 화면에 고정된 채, 마우스 휠(세로 스크롤)을 내리면 카드가 좌우로 흘러간다.
 *                               작은 카드 · 큰 카드가 번갈아, 화면 가로 끝까지 넓게.
 *                「이름 보기」: 큰 번호 + 큰 이름 줄 목록, 줄에 올리면 사진이 커서를 따라 나타남
 */
export default function DoorsBrowser({ methods }: { methods: Method[] }) {
  const [view, setView] = useState<"image" | "list">("image");
  const live = methods.filter((m) => !m.pending).length;

  const head = (
    <div className="db-head">
      {/* 큰 DOORS 제목 · 설명 두 줄은 PM 요청으로 뺐다. 제목은 화면 읽기용으로만 남긴다 */}
      <h1 className="sr-only">도어 / 문 방식 {live}가지</h1>
      <div className="db-toggle" role="group" aria-label="보기 방식">
        <button aria-pressed={view === "image"} onClick={() => setView("image")}>
          사진 보기
        </button>
        <button aria-pressed={view === "list"} onClick={() => setView("list")}>
          이름 보기
        </button>
      </div>
    </div>
  );

  return view === "image" ? <Rail methods={methods} head={head} /> : <List methods={methods} head={head} />;
}

function Rail({ methods, head }: { methods: Method[]; head: React.ReactNode }) {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [extra, setExtra] = useState(0); // 가로로 더 가야 하는 거리(px)
  const [prog, setProg] = useState(0);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const cur = useRef(0);
  const target = useRef(0);
  const raf = useRef(0);
  const drag = useRef<{ y: number; scroll: number; moved: boolean } | null>(null);

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setExtra(Math.max(0, t.scrollWidth - window.innerWidth));
  }, []);

  useIso(() => {
    measure();
    window.addEventListener("resize", measure);
    const imgs = track.current?.querySelectorAll("img") ?? [];
    imgs.forEach((im) => im.addEventListener("load", measure));
    return () => {
      window.removeEventListener("resize", measure);
      imgs.forEach((im) => im.removeEventListener("load", measure));
    };
  }, [measure]);

  // 세로 스크롤 → 가로 이동 (부드럽게 따라감)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      const d = target.current - cur.current;
      cur.current = reduce || Math.abs(d) < 0.5 ? target.current : cur.current + d * 0.14;
      if (track.current) track.current.style.transform = `translate3d(${-cur.current}px,0,0)`;
      raf.current = cur.current === target.current ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const el = outer.current;
      const st = stage.current;
      if (!el || !st) return;
      const hh = parseFloat(getComputedStyle(st).top) || 0; // 고정 헤더 높이
      const start = el.getBoundingClientRect().top + window.scrollY - hh;
      const p = extra > 0 ? Math.min(1, Math.max(0, (window.scrollY - start) / extra)) : 0;
      target.current = p * extra;
      setProg(p);
      if (!raf.current) raf.current = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [extra]);

  const step = (dir: number) => window.scrollBy({ top: dir * window.innerWidth * 0.55, behavior: "smooth" });

  return (
    <section ref={outer} className="db-pin" style={{ height: `calc(100svh + ${extra}px)` }}>
      <div
        ref={stage}
        className="db-stage"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          drag.current = { y: e.clientX, scroll: window.scrollY, moved: false };
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") setCursor({ x: e.clientX, y: e.clientY });
          if (!drag.current) return;
          const dx = e.clientX - drag.current.y;
          if (Math.abs(dx) > 4) drag.current.moved = true;
          window.scrollTo(0, drag.current.scroll - dx); // 끌면 같은 거리만큼 가로로 이동
        }}
        onPointerUp={() => setTimeout(() => (drag.current = null), 0)}
        onPointerLeave={() => {
          drag.current = null;
          setCursor(null);
        }}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div className="db-stage-head">{head}</div>

        <div className="db-viewport">
          <div ref={track} className="db-track">
            {methods.map((m, i) => {
              const big = i % 2 === 1;
              const n = String(i + 1).padStart(2, "0");
              const body = (
                <>
                  <div className="db-cap top">
                    <span>{n}</span>
                    {big && <span>{m.en}</span>}
                  </div>
                  <div className="media">
                    {m.media ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cardImage[m.slug] ?? m.media.poster} alt="" draggable={false} />
                    ) : (
                      <span className="db-pending">본사 자료를 받은 뒤 공개</span>
                    )}
                  </div>
                  <div className="db-cap bottom">
                    {!big && <span className="en">{m.en}</span>}
                    <span className="ko">
                      {m.name}
                      <small>{m.pending ? "추가 시스템 / 준비 중" : m.how}</small>
                    </span>
                  </div>
                </>
              );
              return m.pending ? (
                <div key={m.slug} className={`db-card pending${big ? " big" : ""}`}>
                  {body}
                </div>
              ) : (
                <Link key={m.slug} href={`/doors/${m.slug}`} className={`db-card${big ? " big" : ""}`} draggable={false}>
                  {body}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="db-foot">
          <div className="db-prog" aria-hidden="true">
            <span style={{ transform: `scaleX(${Math.max(0.06, prog)})` }} />
          </div>
          <div className="db-foot-row">
            <span>스크롤하거나 끌어서 넘겨 보세요</span>
            <div className="db-arrows">
              <button onClick={() => step(-1)} aria-label="이전">
                ←
              </button>
              <button onClick={() => step(1)} aria-label="다음">
                →
              </button>
            </div>
            <span className="db-count">
              {String(Math.min(methods.length, Math.floor(prog * (methods.length - 1)) + 1)).padStart(2, "0")} / {String(methods.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {cursor && (
          <span className="db-cursor" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }} aria-hidden="true">
            끌기
          </span>
        )}
      </div>
    </section>
  );
}

function List({ methods, head }: { methods: Method[]; head: React.ReactNode }) {
  const [hover, setHover] = useState<{ i: number; x: number; y: number } | null>(null);
  const m = hover ? methods[hover.i] : null;
  return (
    <section className="db-listwrap" onMouseLeave={() => setHover(null)}>
      <div className="db-wide">{head}</div>
      <ul className="db-list db-wide">
        {methods.map((x, i) => {
          const inner = (
            <>
              <span className="db-li-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="db-li-en">{x.en}</span>
              <span className="db-li-ko">
                {x.name}
                <small>{x.pending ? "준비 중" : x.how}</small>
              </span>
            </>
          );
          return (
            <li
              key={x.slug}
              className={`${x.pending ? "pending" : ""}${hover && hover.i !== i ? " dim" : ""}`}
              onMouseMove={(e) => setHover({ i, x: e.clientX, y: e.clientY })}
            >
              {x.pending ? (
                <div className="db-li">{inner}</div>
              ) : (
                <Link href={`/doors/${x.slug}`} className="db-li">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {m?.media && hover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="db-float" src={cardImage[m.slug] ?? m.media.poster} alt="" style={{ transform: `translate(${hover.x + 24}px, ${hover.y - 120}px)` }} />
      )}
    </section>
  );
}
