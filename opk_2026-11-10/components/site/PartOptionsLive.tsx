"use client";

import { useState } from "react";
import { partOptions } from "@/content/site";
import { thumb } from "@/components/site/thumb";

/**
 * 11-16: 골조 · 유리 · 손잡이 — 옵션에 올리거나 누르면 큰 사진이 그 샘플 클로즈업으로 바뀜(비교용).
 * 클로즈업은 샘플 박스 사진(ent-sample-fg.webp, 1448×1086)에서 그 조각만 확대해 보여 줌.
 * 사진에 없는 골조 색은 실버 프로파일 위에 그 색을 곱해(multiply) 미리 보기로.
 */
const BOX = "/media/generated/ent-sample-fg.webp";
const W = 1448;
const H = 1086;
type Crop = { x: number; y: number; w: number };
const FRAME_CROP: Record<string, Crop> = {
  블랙: { x: 310, y: 265, w: 360 },
  샴페인: { x: 640, y: 325, w: 360 },
  실버: { x: 970, y: 375, w: 360 },
};
const GLASS_CROP: Record<string, Crop> = {
  투명: { x: 222, y: 592, w: 260 },
  브론즈: { x: 445, y: 668, w: 260 },
  샤틴: { x: 720, y: 728, w: 260 },
  모루: { x: 720, y: 728, w: 260 },
  플루트: { x: 1010, y: 760, w: 260 },
};
const cropStyle = ({ x, y, w }: Crop): React.CSSProperties => {
  const h = (w * 3) / 4;
  return {
    backgroundImage: `url(${thumb(BOX)})`,
    backgroundSize: `${(W / w) * 100}% auto`,
    backgroundPosition: `${(x / (W - w)) * 100}% ${(y / (H - h)) * 100}%`,
  };
};

type Pick = { label: string; crop?: Crop; tint?: string; pattern?: string };

function Stage({ scene, sceneCap, pick }: { scene: string; sceneCap: string; pick: Pick | null }) {
  return (
    <figure className="po-pic">
      <div className="po-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(scene)} alt="" loading="lazy" decoding="async" />
        <div className={`po-close${pick?.crop ? " on" : ""}`} style={pick?.crop ? cropStyle(pick.crop) : undefined} aria-hidden="true">
          {pick?.tint && <i className="po-tint" style={{ background: pick.tint }} />}
          {pick?.pattern && <i className="po-pattern" style={{ background: pick.pattern }} />}
        </div>
      </div>
      <figcaption>{pick ? `${pick.label} 샘플 / 실물 확대` : sceneCap}</figcaption>
    </figure>
  );
}

/** 올리면 미리 보기, 누르면 고정(다시 누르면 풀림) */
function usePick() {
  const [fixed, setFixed] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const cur = hover ?? fixed;
  const bind = (key: string) => ({
    onMouseEnter: () => setHover(key),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(key),
    onBlur: () => setHover(null),
    onClick: () => setFixed((f) => (f === key ? null : key)),
    "aria-pressed": fixed === key,
    className: `po-opt${cur === key ? " on" : ""}`,
    type: "button" as const,
  });
  return { cur, bind };
}

export default function PartOptionsLive() {
  const frame = usePick();
  const glass = usePick();

  const allFrame = partOptions.frame.flatMap((g) => g.items.map((it) => ({ ...it, group: g.group })));
  const fSel = allFrame.find((it) => `${it.group}-${it.n}` === frame.cur);
  const framePick: Pick | null = fSel
    ? FRAME_CROP[fSel.n]
      ? { label: `${fSel.group} ${fSel.n}`, crop: FRAME_CROP[fSel.n] }
      : { label: `${fSel.group} ${fSel.n}`, crop: FRAME_CROP["실버"], tint: fSel.c }
    : null;

  const gSel = partOptions.glass.find((g) => g.n === glass.cur);
  const glassPick: Pick | null = gSel ? { label: `${gSel.n} 유리`, crop: GLASS_CROP[gSel.n], pattern: gSel.n === "모루" ? gSel.c : undefined } : null;

  return (
    <div className="po">
      <div className="po-row" data-rv>
        <p className="po-k">
          <em>01</em>골조 마감
        </p>
        <Stage scene={BOX} sceneCap="골조 마감 예시 / 색을 고르면 샘플로 바뀌어요" pick={framePick} />
        <div className="po-groups">
          {partOptions.frame.map((g) => (
            <div key={g.group} className="po-g">
              <p className="po-gt">
                <b>{g.group}</b> {g.note}
              </p>
              <ul className="po-sw">
                {g.items.map((it) => (
                  <li key={it.n}>
                    <button {...frame.bind(`${g.group}-${it.n}`)}>
                      <i style={{ background: it.c }} aria-hidden="true" />
                      {it.n}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="po-row" data-rv>
        <p className="po-k">
          <em>02</em>유리
        </p>
        <Stage scene="/media/generated/sliding-wide.webp" sceneCap="유리 예시 / 유리를 고르면 샘플로 바뀌어요" pick={glassPick} />
        <ul className="po-glass">
          {partOptions.glass.map((g) => (
            <li key={g.n}>
              <button {...glass.bind(g.n)}>
                <b>{g.n}</b>
                <span className="gv-dots" role="img" aria-label={`안이 보이는 정도 다섯 칸 중 ${g.v}칸`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className={n <= g.v ? "on" : undefined} />
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="po-row" data-rv>
        <p className="po-k">
          <em>03</em>손잡이
        </p>
        <Stage scene="/media/generated/showroom-try.webp" sceneCap="손잡이 예시 / 바 손잡이" pick={null} />
        <ul className="po-handle">
          {partOptions.handle.map((h) => (
            <li key={h.n}>
              <b>{h.n}</b>
              <span>{h.v}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="ent-note">색과 유리, 손잡이는 샘플 박스로 실물을 먼저 확인하세요.</p>
    </div>
  );
}
