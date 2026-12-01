"use client";

import { useEffect, useRef } from "react";

/**
 * 아스키 큰 글자 — 영문 문장을 큰 글꼴로 그려 칸마다 덮인 정도를 재고, 그 정도만큼 빽빽한 글자로 바꿔 <pre> 에 쓴다.
 * 진짜 글자(텍스트)라서 선명하고 복사도 된다. 화면에 들어오면 뒤섞였다 가라앉고, 마우스를 지나가면 그 근처 글자가 흔들린다.
 * 화면 폭에 맞춰 칸 수를 다시 잰다. 읽는 사람용 글은 aria-label.
 */
const FILL = " .:-=+*#%@";
const NOISE = "!/\\|_-=+*<>[]{}?#%&@01";

export default function AsciiWord({ text, className = "", lines, weight = 600, as: Tag = "p", fill = FILL, rows: fixRows }: { /** 정하면 글자 높이를 이 칸 수로 고정(폭에 맞추지 않음) — 숫자 여럿을 같은 크기로 */ rows?: number; text: string; className?: string; /** 줄 나눔 (없으면 text 한 줄) */ lines?: string[]; weight?: number; as?: "p" | "h1" | "h2"; fill?: string }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = ref.current;
    if (!pre) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = lines ?? [text];
    let grid: number[][] = []; // 칸마다 FILL 번호
    let C = 0;
    let shown: string[] = [];
    let raf = 0;
    let t0 = 0;
    const hover = { x: -99, y: -99, until: 0 };

    const measure = () => {
      const probe = document.createElement("span");
      probe.textContent = "0".repeat(100);
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit";
      pre.appendChild(probe);
      const cwPx = probe.getBoundingClientRect().width / 100;
      pre.removeChild(probe);
      const lh = parseFloat(getComputedStyle(pre).lineHeight) || cwPx / 0.6;
      return { cwPx, lh };
    };

    const build = () => {
      const { cwPx, lh } = measure();
      const width = pre.clientWidth;
      if (!width || !cwPx) return;
      C = Math.floor(width / cwPx);
      const disp = getComputedStyle(document.documentElement).getPropertyValue("--f-disp").trim() || "sans-serif";
      // 글꼴 크기: 가장 긴 줄이 C 칸에 꼭 맞게. 칸 하나 = 가로 cw, 세로 lh → 픽셀 비율 그대로 그린다
      const S = 4; // 칸 하나를 S×S 로 재서 덮인 정도 계산
      const c = document.createElement("canvas");
      const g = c.getContext("2d", { willReadFrequently: true })!;
      const ratio = lh / cwPx; // 칸 세로/가로
      g.font = `${weight} 100px ${disp}`;
      const widest = Math.max(...rows.map((r) => g.measureText(r).width));
      const fitW = (C * S) / widest * 100 * 0.98; // 폭에 꼭 맞는 글꼴 크기 (칸 격자 단위)
      const px = fixRows ? Math.min(fitW, (fixRows * S * ratio) / 0.86) : fitW;
      const rowCells = Math.ceil((px * 0.86) / (S * ratio)); // 한 줄 높이 칸 수 (대문자 높이 + 조금)
      const R = rowCells * rows.length + 1;
      c.width = C * S;
      c.height = Math.ceil(R * S * ratio);
      g.fillStyle = "#000";
      g.font = `${weight} ${px}px ${disp}`;
      g.textBaseline = "alphabetic";
      rows.forEach((r, i) => g.fillText(r, 0, (i + 1) * rowCells * S * ratio - px * 0.08));
      const data = g.getImageData(0, 0, c.width, c.height).data;
      grid = [];
      const cellH = S * ratio;
      for (let y = 0; y < R; y++) {
        const line: number[] = [];
        for (let x = 0; x < C; x++) {
          let sum = 0, cnt = 0;
          for (let yy = Math.floor(y * cellH); yy < Math.floor((y + 1) * cellH); yy++) {
            for (let xx = x * S; xx < (x + 1) * S; xx++) {
              sum += data[(yy * c.width + xx) * 4 + 3];
              cnt++;
            }
          }
          const a = cnt ? sum / cnt / 255 : 0;
          line.push(Math.round(Math.min(1, a * 1.15) * (fill.length - 1)));
        }
        grid.push(line);
      }
      // 끝의 빈 줄 정리
      while (grid.length && grid[grid.length - 1].every((v) => v === 0)) grid.pop();
      while (grid.length && grid[0].every((v) => v === 0)) grid.shift();
      shown = grid.map((l) => l.map((v) => fill[v]).join(""));
      pre.textContent = shown.join("\n");
      pre.dataset.lh = String(lh);
      pre.dataset.cw = String(cwPx);
    };

    const tick = (now: number) => {
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;
      const settle = reduce ? 1 : Math.min(1, t / 0.9);
      const hv = now < hover.until;
      let busy = settle < 1 || hv;
      const out = grid.map((l, y) =>
        l
          .map((v, x) => {
            if (v === 0) {
              if (settle < 1 && Math.random() < 0.02 * (1 - settle)) return NOISE[(Math.random() * NOISE.length) | 0];
              return " ";
            }
            // 칸마다 다른 순간에 제자리로 (왼쪽부터 쓸려 가듯)
            const at = (x / Math.max(1, C)) * 0.7 + ((x * 7 + y * 13) % 10) / 40;
            if (settle < at + 0.12) return NOISE[(Math.random() * NOISE.length) | 0];
            if (hv) {
              const d = Math.hypot(x - hover.x, (y - hover.y) * 1.8);
              if (d < 7 && Math.random() < 0.55 * (1 - d / 7)) return NOISE[(Math.random() * NOISE.length) | 0];
            }
            return fill[v];
          })
          .join(""),
      );
      pre.textContent = out.join("\n");
      if (busy) raf = requestAnimationFrame(tick);
      else raf = 0;
    };

    const start = () => {
      t0 = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const b = pre.getBoundingClientRect();
      const cw = parseFloat(pre.dataset.cw || "6");
      const lh = parseFloat(pre.dataset.lh || "10");
      hover.x = (e.clientX - b.left) / cw;
      hover.y = (e.clientY - b.top) / lh;
      hover.until = performance.now() + 220;
      if (!raf) {
        t0 = performance.now() - 5000; // 가라앉은 상태에서 흔들기만
        raf = requestAnimationFrame(tick);
      }
    };

    let ready = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && ready) start();
    }, { threshold: 0.2 });
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      build();
      ready = true;
      io.observe(pre);
    });
    const ro = new ResizeObserver(() => ready && build());
    ro.observe(pre);
    pre.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      pre.removeEventListener("pointermove", onMove);
    };
  }, [text, lines, weight, fill, fixRows]);

  // <pre> 는 <p> · <h2> 안에 못 들어가므로 바깥은 div, 읽는 사람용 진짜 제목은 눈에 안 보이게 따로
  const label = (lines ?? [text]).join(" ");
  return (
    <div className={`asw ${className}`}>
      <Tag className="sr-only">{label}</Tag>
      <pre ref={ref} aria-hidden="true" />
    </div>
  );
}
