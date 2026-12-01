"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * 홈 풀페이지 — 섹션마다 화면 한 장(100vh). 휠 · 키보드(↑↓ · PageUp/Down · Space) · 터치 밀기로 한 장씩 넘어가고,
 * 넘어갈 때 큐브가 굴러가듯 돈다(나가는 면은 아래 모서리를 축으로 위로 접히고, 들어오는 면은 위 모서리를 축으로 아래에서 올라옴).
 * 지금 면 + 넘어가는 동안의 두 면만 보이게 해(나머지 display:none) 화면에 들어올 때 시작하는 효과들(점 제목 · 지도 · 등장)이 그대로 돈다.
 * 스크롤 양으로 움직이던 부분(첫 화면 문 열림 · 선 도면 · 연표)은 면에 도착하면 data-fp-p 가 0 → 1 로 시간에 따라 차고,
 * 그 부품들이 이 값을 읽는다(fpProgress). 900px 이하 · 동작 줄이기 설정이면 원래대로 세로 스크롤.
 */
const DUR = 1000; // 큐브 넘김
/** 면에 도착한 뒤 안쪽 진행(0→1)에 걸리는 시간 — 순서대로 첫 화면 · 연표 · 방식 · 선 도면 · 만드는 과정 · 쇼룸 · 푸터 */
/** 면에 들어올 때 제목과 함께 차례로 떠오르는 것들 (fp.css .fp-in) */
const ENTER = ".l-label, .hl-head .l-ko, .hl-head .l-go, .ltl-yr b, .lm-list li, .lm-view, .hl-draw-l, .hl-draw-r .l-ko, .hl-steps li, .hl-steps-line, .hl-show-l > .l-ko, .l-table > div, .hl-acts, .lglobe, .lx-top, .lx-ko, .lx-read, .lf-go, .lf-stop, .lf-bot";
const PLAY = [2600, 1400, 800, 2200, 800, 800, 800];

/** 풀페이지 안이면 그 면의 진행값(0~1), 아니면 null — LHero · LDraw · LTimeline 이 스크롤 대신 읽는다 */
export function fpProgress(el: Element) {
  const f = el.closest<HTMLElement>(".fp-on .fp-s");
  return f ? Number(f.dataset.fpP ?? 0) : null;
}

export default function LFull({ children, labels }: { children: React.ReactNode; labels: string[] }) {
  const faces = Children.toArray(children);
  const n = faces.length;
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [cur, setCur] = useState(0);
  const st = useRef({ cur: 0, busy: false, last: 0, acc: 0, block: 0, lastEv: 0, env: 0, start: 0, queued: 0 as 0 | 1 | -1 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    const apply = () => setOn(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current!;
    const fs = Array.from(el.querySelectorAll<HTMLElement>(":scope > .fp-s"));
    if (!on) {
      html.classList.remove("fp-on");
      fs.forEach((f) => ((f.style.display = ""), (f.dataset.fpP = "")));
      return;
    }
    html.classList.add("fp-on");
    window.scrollTo(0, 0);
    let raf = 0;
    const tick = () => window.dispatchEvent(new Event("scroll"));

    /** 면 i 안쪽 진행을 0 → 1 로 재생 */
    const play = (i: number) => {
      cancelAnimationFrame(raf);
      const f = fs[i];
      const t0 = performance.now();
      const d = PLAY[i] ?? 800;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / d);
        f.dataset.fpP = p.toFixed(4);
        tick();
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const show = (i: number) => {
      fs.forEach((f, j) => (f.style.display = j === i ? "" : "none"));
      fs.forEach((f, j) => j !== i && (f.dataset.fpP = "0"));
      html.style.setProperty("--read", String(n > 1 ? i / (n - 1) : 0));
    };
    // 면마다 떠오를 것들에 차례 번호(--fi)
    fs.forEach((f) => f.querySelectorAll<HTMLElement>(ENTER).forEach((e, k) => e.style.setProperty("--fi", String(Math.min(k, 14)))));
    show(st.current.cur);
    fs[st.current.cur].classList.add("fp-in");
    play(st.current.cur);

    const go = (dir: 1 | -1) => {
      const s = st.current;
      const to = s.cur + dir;
      if (s.busy || to < 0 || to >= n) return;
      s.busy = true;
      s.start = performance.now();
      // 도는 동안: 그림자는 필터 대신 겹친 막의 투명도로(합성만 해서 가볍다), 캔버스 · 낟알은 잠시 멈춤(html.fp-moving)
      html.classList.add("fp-moving");
      const a = fs[s.cur];
      const b = fs[to];
      b.dataset.fpP = "0";
      b.style.display = "";
      b.classList.remove("fp-in");
      // 큐브가 38% 쯤 돌았을 때 — 제목 점이 모이기 시작하는 때에 맞춰 나머지도 차례로 떠오른다
      setTimeout(() => b.classList.add("fp-in"), DUR * 0.38);
      const down = dir === 1;
      a.style.transformOrigin = down ? "50% 100%" : "50% 0%";
      b.style.transformOrigin = down ? "50% 0%" : "50% 100%";
      const ease = "cubic-bezier(.65, 0, .25, 1)";
      const out = a.animate(
        [{ transform: "none" }, { transform: down ? "translateY(-100%) rotateX(90deg)" : "translateY(100%) rotateX(-90deg)" }],
        { duration: DUR, easing: ease },
      );
      b.animate([{ transform: down ? "translateY(100%) rotateX(-90deg)" : "translateY(-100%) rotateX(90deg)" }, { transform: "none" }], {
        duration: DUR,
        easing: ease,
      });
      tick();
      const shade = (f: HTMLElement, from: number, to: number) => f.querySelector<HTMLElement>(":scope > .fp-shade")?.animate([{ opacity: from }, { opacity: to }], { duration: DUR, easing: ease });
      shade(a, 0, 0.35);
      shade(b, 0.35, 0);
      out.onfinish = () => {
        a.classList.remove("fp-in");
        html.classList.remove("fp-moving");
        s.cur = to;
        setCur(to);
        show(to);
        play(to);
        if (s.queued) {
          // 도는 중에 들어온 두 번째 스크롤 — 바로 이어서 한 칸 더
          const q = s.queued;
          s.queued = 0;
          s.busy = false;
          setTimeout(() => go(q), 40);
          return;
        }
        setTimeout(() => (s.busy = false), 120);
        // 트랙패드 관성으로 이어지는 휠은 무시 — 휠이 잠잠해질 때까지
        s.block = performance.now() + 500;
      };
    };
    const jump = (i: number) => {
      const s = st.current;
      if (s.busy || i === s.cur) return;
      // 여러 장을 건너뛰면 바로 옆으로 붙인 뒤 한 번만 굴린다
      const dir = i > s.cur ? 1 : -1;
      fs[s.cur].style.display = "none";
      s.cur = i - dir;
      fs[s.cur].style.display = "";
      go(dir as 1 | -1);
    };
    (el as HTMLDivElement & { fpJump?: (i: number) => void }).fpJump = jump;

    const onWheel = (e: WheelEvent) => {
      // 메뉴 판처럼 따로 스크롤되는 곳은 건드리지 않는다
      if ((e.target as Element)?.closest?.(".lh-panel")) return;
      e.preventDefault();
      const s = st.current;
      const now = performance.now();
      // 새로 굴린 휠인지 — 엄격하게: 휠이 300ms 넘게 멈췄다 다시 왔거나(마우스 두 번),
      // 잦아들던 값(최근 최고치 env)의 2.5배 넘게 갑자기 튀었을 때만(트랙패드 두 번 밀기). 한 번 세게 민 흔들림은 아님
      const ad = Math.abs(e.deltaY);
      const fresh = now - s.lastEv > 300 || (ad > 40 && ad > s.env * 2.5);
      s.env = Math.max(ad, s.env * 0.92);
      s.lastEv = now;
      if (s.busy) {
        // 도는 중에 한 번 더 굴리면 기억해 뒀다가 다 돌자마자 한 칸 더 — 넘김 시작 0.3초 안은 같은 동작으로 보고 무시
        if (fresh && ad > 8 && now - s.start > 300) s.queued = e.deltaY > 0 ? 1 : -1;
        return;
      }
      if (now < s.block) {
        if (!(fresh && ad > 8)) {
          s.block = Math.max(s.block, now + 180);
          return;
        }
        s.block = 0;
        s.acc = 0;
      }
      if (now - s.last > 200) s.acc = 0;
      s.last = now;
      s.acc += e.deltaY;
      if (Math.abs(s.acc) > 40) {
        go(s.acc > 0 ? 1 : -1);
        s.acc = 0;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element)?.closest?.("input, textarea, select")) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key)) (e.preventDefault(), go(1));
      if (["ArrowUp", "PageUp"].includes(e.key)) (e.preventDefault(), go(-1));
      if (e.key === "Home") (e.preventDefault(), jump(0));
      if (e.key === "End") (e.preventDefault(), jump(n - 1));
    };
    let ty = 0;
    const onTs = (e: TouchEvent) => (ty = e.touches[0].clientY);
    const onTe = (e: TouchEvent) => {
      const d = ty - e.changedTouches[0].clientY;
      if (Math.abs(d) > 50) go(d > 0 ? 1 : -1);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTs, { passive: true });
    window.addEventListener("touchend", onTe, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTs);
      window.removeEventListener("touchend", onTe);
      html.classList.remove("fp-on", "fp-moving");
      html.style.removeProperty("--read");
      fs.forEach((f) => ((f.style.display = ""), (f.dataset.fpP = "")));
    };
  }, [on, n]);

  return (
    <div ref={root} className="fp">
      {faces.map((c, i) => (
        <div key={i} className="fp-s" data-fp-i={i}>
          {c}
          <i className="fp-shade" aria-hidden="true" />
        </div>
      ))}
      {on && (
        <ol className="fp-dots" aria-label="섹션">
          {labels.map((l, i) => (
            <li key={l}>
              <button
                className={i === cur ? "on" : undefined}
                aria-label={l}
                aria-current={i === cur ? "true" : undefined}
                onClick={() => (root.current as (HTMLDivElement & { fpJump?: (i: number) => void }) | null)?.fpJump?.(i)}
              >
                <span>{l}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
