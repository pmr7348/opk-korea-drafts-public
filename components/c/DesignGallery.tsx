"use client";

import { useState } from "react";

/**
 * 11-17: 디자인 상세 「이 디자인 자세히 보기」 갤러리 — 큰 화면 1 + 썸네일(디자인 사진 · 3D 움직임 · 유리 · 손잡이).
 * 썸네일을 누르면 큰 화면이 바뀐다. 3D 는 큰 화면에 있을 때만 반복 재생. 오른쪽 위 공유하기(폰은 공유 창, PC는 링크 복사).
 */
export type GalleryItem = { kind: "img" | "video"; src: string; poster?: string; label: string; cap: string; alt?: string };

export default function DesignGallery({ items, title, compare, aside }: { items: GalleryItem[]; title: string; compare?: React.ReactNode; /** 11-19: 큰 사진 오른쪽 칸 — 있으면 썸네일은 사진 아래 한 줄 */ aside?: React.ReactNode }) {
  const [k, setK] = useState(0);
  const [msg, setMsg] = useState("");
  const it = items[k];
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${title} | OPK`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMsg("링크를 복사했어요");
    } catch (e) {
      // 04 #6: 공유 창을 닫은 것(AbortError)은 조용히, 복사 실패는 알려 줌
      if ((e as Error)?.name === "AbortError") {
        setMsg("");
        return;
      }
      setMsg("링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요.");
    }
    window.setTimeout(() => setMsg(""), 2200);
  };
  return (
    <div className={`dg${aside ? " dg-has-aside" : ""}`}>
      <div className="dg-main">
        {it.kind === "video" ? (
          <video key={it.src} src={it.src} poster={it.poster} muted loop autoPlay playsInline aria-label={it.cap} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={it.src} src={it.src} alt={it.alt ?? it.cap} />
        )}
        <p className="dg-cap">
          <b>{it.label}</b>
          {it.cap}
        </p>
        <div className="dg-acts">
          {compare}
          <button type="button" className="dg-share" onClick={share}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="18" cy="5" r="2.6" />
              <circle cx="6" cy="12" r="2.6" />
              <circle cx="18" cy="19" r="2.6" />
              <path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4" />
            </svg>
            공유하기
          </button>
          <span className="dg-msg" role="status" aria-live="polite">
            {msg}
          </span>
        </div>
      </div>
      <ul className="dg-thumbs" role="tablist" aria-label="사진 고르기">
        {items.map((x, i) => (
          <li key={x.src}>
            <button type="button" role="tab" aria-selected={i === k} className={i === k ? "on" : ""} onClick={() => setK(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.kind === "video" ? x.poster : x.src} alt="" loading="lazy" />
              {x.kind === "video" && <i className="dg-play" aria-hidden="true" />}
              <span>{x.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {aside && <aside className="dg-aside">{aside}</aside>}
    </div>
  );
}
