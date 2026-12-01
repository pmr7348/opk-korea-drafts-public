"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * 페이지 이동 전환 (리론 모란 방식)
 * - 일반 링크: 검정 띠 3줄이 계단처럼 덮고(cover) → 이동 → 같은 계단 모양으로 걷힘(reveal)
 * - 전체 메뉴 안 링크: 띠 없이, 메뉴 글자가 아래로 스르르 내려간 뒤(MenuDrawer) 이동
 * - 새 페이지가 나타날 때: 화면에 보이는 요소들이 차례로 아래에서 스르르 올라오고, 사진은 어두운 톤에서 밝아짐
 */
const BANDS = 3;
const BAND_MS = 620;
const STAGGER = 80;
const COVER_MS = BAND_MS + STAGGER * (BANDS - 1);
const MENU_OUT_MS = 820; // 메뉴 글자가 내려가는 시간

type Phase = "idle" | "cover" | "covered" | "reveal";

const RISE = [
  "main .crumbs",
  "main .eyebrow",
  "main h1",
  "main h2",
  "main h3",
  "main .lead",
  "main p",
  "main .media",
  "main .btn",
  "main .chip",
  "main .link-arrow",
  "main .db-cap",
  "main .db-toggle",
  "main .db-li",
  "main .db-prog",
  "main .subtabs li",
  "main dl > div",
  "main .steps li",
  "main .dt-cap",
  ".hh-logo",
  ".hh-links",
].join(",");

/** 화면에 보이는 요소들을 위에서부터 차례로 올라오게 한다 */
function riseIn(baseDelay = 0) {
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.remove("pt-hide");
    return;
  }
  const vh = window.innerHeight;
  const all = Array.from(document.querySelectorAll<HTMLElement>(RISE));
  const picked: HTMLElement[] = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh || r.width === 0) continue;
    if (picked.some((p) => p.contains(el))) continue; // 이미 고른 요소 안에 있는 건 같이 움직임
    picked.push(el);
  }
  picked
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
    .slice(0, 40)
    .forEach((el, i) => {
      const delay = baseDelay + Math.min(i, 16) * 55;
      const isImg = el.classList.contains("media");
      el.animate(
        [
          { transform: "translateY(64px)", opacity: 0 },
          { transform: "translateY(0)", opacity: 1 },
        ],
        { duration: 1000, delay, easing: "cubic-bezier(0.2, 0.75, 0.2, 1)", fill: "backwards" },
      );
      if (isImg) {
        el.animate([{ filter: "grayscale(1) brightness(.35)" }, { filter: "grayscale(0) brightness(1)" }], {
          duration: 1400,
          delay: delay + 150,
          easing: "ease-out",
          fill: "backwards",
        });
      }
    });
  // 애니메이션이 시작 상태(투명)를 잡은 뒤에 가림을 푼다 → 먼저 보였다가 다시 올라오는 깜빡임 없음
  root.classList.remove("pt-hide");
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef<{ to: string; mode: "bands" | "menu" } | null>(null);
  const timers = useRef<number[]>([]);
  const fallback = useRef<number | undefined>(undefined);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  // 첫 방문에도 요소가 올라오며 시작
  useEffect(() => {
    requestAnimationFrame(() => riseIn(100));
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (pending.current) return;
      const to = url.pathname + url.search + url.hash;
      const mode = a.closest(".fm") ? "menu" : "bands";
      pending.current = { to, mode };
      const go = () => {
        document.documentElement.classList.add("pt-hide"); // 새 페이지가 그려져도 올라오기 전까지 숨김
        router.push(to);
        fallback.current = window.setTimeout(() => pending.current?.to === to && finish(), 4000);
      };
      if (mode === "menu") {
        later(go, MENU_OUT_MS);
      } else {
        setPhase("cover");
        later(() => {
          setPhase("covered");
          go();
        }, COVER_MS);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const finish = () => {
    window.clearTimeout(fallback.current);
    const mode = pending.current?.mode ?? "bands";
    const hash = pending.current ? new URL(pending.current.to, location.href).hash : "";
    pending.current = null;
    // /brand#care처럼 섹션 주소면 그 섹션에서, 아니면 맨 위에서 시작
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (mode === "menu") {
      requestAnimationFrame(() => riseIn(60));
      return;
    }
    setPhase("reveal");
    requestAnimationFrame(() => riseIn(220));
    later(() => setPhase("idle"), COVER_MS + 50);
  };

  useEffect(() => {
    if (!pending.current) return;
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <div className={`pt pt-${phase}`} aria-hidden="true">
      {Array.from({ length: BANDS }, (_, i) => (
        <span
          key={i}
          className="pt-band"
          style={{
            top: `${(i * 100) / BANDS}%`,
            height: `calc(${100 / BANDS}% + 1px)`,
            transitionDelay: `${(BANDS - 1 - i) * STAGGER}ms`,
            transitionDuration: `${BAND_MS}ms`,
          }}
        />
      ))}
    </div>
  );
}
