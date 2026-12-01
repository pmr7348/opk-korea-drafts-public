"use client";

import { useState } from "react";
import TrackFeed, { type FeedStats } from "./TrackFeed";

/**
 * 홈 첫 화면 — 실제 시공 영상(hero.mp4)을 흑백으로 깔고 움직이는 문 · 사람을 실시간 추적.
 * 화면 네 구석 계기판(FEED · REC · 잡힌 수 · FPS), 아래 큰 영문 두 줄 + 오른쪽 한국어.
 */
export default function TrackHero({ src, en, ko, sub }: { src: string; en: string[]; ko: string[]; sub: string }) {
  const [s, setS] = useState<FeedStats>({ n: 0, fps: 0, ids: [] });
  return (
    <section className="tkh" aria-label="OPK">
      <TrackFeed src={src} className="tkh-feed" max={4} invert={0} dim={0.3} onStats={setS} label="OPK 문이 열리고 닫히는 시공 영상" />
      <div className="tkh-grid" aria-hidden="true" />
      <div className="tkh-hud" aria-hidden="true">
        <span>FEED 01 — OPK MOTION LAB</span>
        <span className="tkh-rec">
          <i /> REC
        </span>
        <span>
          OBJ <b>{String(s.n).padStart(2, "0")}</b> · {String(s.fps).padStart(2, "0")} FPS
        </span>
        <span>ID {s.ids.slice(0, 6).map((i) => String(i).padStart(2, "0")).join(" ") || "--"}</span>
      </div>
      <div className="tkh-copy">
        <p className="tkh-en" aria-hidden="true">
          {en.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <div className="tkh-ko">
          <h1>
            {ko.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h1>
          <p>{sub}</p>
        </div>
      </div>
      <span className="tkh-scroll" aria-hidden="true">
        SCROLL <i />
      </span>
    </section>
  );
}
