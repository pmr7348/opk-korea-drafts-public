"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { sectionOf } from "@/components/m/sections";

/**
 * 큰 메뉴 사이 이동만 옆으로 굴러가는 큐브 — 홈 · 도어 · 브랜드 · 쇼룸 · 엔터프라이즈 중 다른 묶음으로 가는 링크를 누르면
 * 화면 전체가 옆으로 도는 큐브처럼 바뀐다(View Transitions: 지금 화면 = 왼쪽으로 접히며 나가고, 새 화면 = 오른쪽에서 들어옴).
 * 같은 묶음 안의 하위 페이지 이동 · 섹션별 위아래 이동은 큐브 없음. 헤더는 제자리(view-transition-name). 모양은 l2.css ::view-transition-*
 * View Transitions 를 못 쓰는 브라우저 · 동작 줄이기면 평소처럼 바로 이동.
 */
const key = (p: string) => sectionOf(p)?.key ?? (p === "/" ? "home" : "other");
/** 메뉴 순서 — 오른쪽 메뉴로 가면 새 화면이 오른쪽에서, 왼쪽 메뉴로 가면 왼쪽에서 들어온다 */
const ORDER = ["home", "doors", "brand", "showroom", "enterprise", "other"];

export default function LCube() {
  const router = useRouter();
  const path = usePathname() ?? "/";
  const done = useRef<(() => void) | null>(null);

  // 새 페이지가 그려지면 큐브를 시작하게 알린다
  useEffect(() => {
    const d = done.current;
    if (!d) return;
    done.current = null;
    // 전환 대기 중엔 화면 그리기(requestAnimationFrame)가 멈춰 있으므로 타이머로 알린다 — rAF 로 기다리면 서로 기다리다 전환이 건너뛰어졌다
    setTimeout(d, 30);
  }, [path]);

  useEffect(() => {
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> } };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      const to = a.pathname;
      const from = location.pathname;
      if (to === from || key(to) === key(from)) return; // 같은 묶음 → 큐브 없음
      e.preventDefault();
      const back = ORDER.indexOf(key(to)) < ORDER.indexOf(key(from));
      document.documentElement.classList.add("cube-x");
      document.documentElement.classList.toggle("cube-back", back);
      const vt = doc.startViewTransition!(
        () =>
          new Promise<void>((res) => {
            done.current = res;
            router.push(a.pathname + a.search + a.hash);
            setTimeout(res, 2500); // 늦어도 넘어가게
          }),
      );
      vt.finished.finally(() => {
        document.documentElement.classList.remove("cube-x", "cube-back");
        window.scrollTo(0, 0);
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
