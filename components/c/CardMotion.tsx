"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { MOTION } from "@/content/motion";

/**
 * 11-24: 디자인 카드 3D 열림 영상 — 기획(dasom-v2) DoorsCatalog · DoorMotion 결
 * - 마우스: 카드(li)에 올리거나 키보드로 고르면 사진 위로 그 방식의 3D 열림 영상이 나타나 처음부터 재생, 떼면 멈추고 사진으로
 * - 터치 화면(11-25 사용자 의견): 저절로 재생하지 않음 — 사진 왼쪽 아래 ▶ 버튼(32px)을 눌러야 재생, ■ 를 누르면 사진으로.
 *   화면 밖으로 나가면 멈춤. 버튼은 카드 링크 밖(li)에 둠(링크 안 버튼 겹침 방지, 비교 담기와 같은 방식)
 * - 영상은 재생할 때만 받음(preload="none"), 움직임 줄이기 설정이면 아무것도 안 함
 * 영상이 보이는 동안 figure 에 .is-motion → CSS(visual-1124.css)가 영상 · 「3D 연출」 배지를 보이고 「AI 연출 이미지」 배지를 숨김
 */
// 11-25: 마우스 화면 / 터치 화면을 처음 한 번만 정하면, 개발자 도구에서 폰 화면으로 바꾸거나 태블릿에 마우스를 꽂았을 때 ▶ 가 안 생김 → 바뀔 때마다 다시 정함
const HOVER = "(hover: hover)";
const subHover = (cb: () => void) => {
  const mq = window.matchMedia(HOVER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useHover = () => useSyncExternalStore(subHover, () => window.matchMedia(HOVER).matches, () => true);

export default function CardMotion({ method, methodName }: { method: string; methodName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const m = MOTION[method];
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 12, top: 12 });
  const ctl = useRef<{ play: () => void; stop: () => void } | null>(null);
  const hover = useHover();
  useEffect(() => {
    const v = ref.current;
    const fig = v?.closest(".cm-host, figure");
    const host = v?.closest("li") ?? fig;
    if (!v || !fig || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => {
      fig.classList.add("is-motion");
      v.currentTime = 0;
      v.playbackRate = 0.9;
      v.play().catch(() => {});
    };
    const stop = () => {
      fig.classList.remove("is-motion");
      v.pause();
    };
    if (hover) {
      setHost(null);
      host.addEventListener("mouseenter", play);
      host.addEventListener("mouseleave", stop);
      host.addEventListener("focusin", play);
      host.addEventListener("focusout", stop);
      return () => {
        host.removeEventListener("mouseenter", play);
        host.removeEventListener("mouseleave", stop);
        host.removeEventListener("focusin", play);
        host.removeEventListener("focusout", stop);
        stop();
      };
    }
    // 터치: 버튼으로만 재생. 버튼 자리 = 사진 왼쪽 위(링크 밖 부모 기준)
    const out = (v.closest("li, .cb-head") as HTMLElement | null) ?? null;
    if (!out) return;
    out.classList.add("cm-play-host");
    const place = () => {
      const a = out.getBoundingClientRect();
      const b = fig.getBoundingClientRect();
      setPos({ left: Math.round(b.left - a.left) + 12, top: Math.round(b.bottom - a.top) - 40 }); // 36px, 가운데선을 오른쪽 아래 「AI 연출 이미지」 표시와 맞춤
    };
    place();
    window.addEventListener("resize", place);
    ctl.current = {
      play: () => { play(); setOn(true); },
      stop: () => { stop(); setOn(false); },
    };
    setHost(out);
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) ctl.current?.stop(); });
    io.observe(fig);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", place);
      ctl.current?.stop();
    };
  }, [hover]);
  if (!m) return null;
  return (
    <>
      <video ref={ref} className="cm-video" src={m.src} poster={m.poster} muted loop playsInline preload="none" aria-hidden="true" />
      <span className="sg-note cm-note" aria-hidden="true">
        3D 연출{methodName && <span className="cm-note-m"> / {methodName.replace(/\s*도어$/, "")} 여는 모습</span>}
      </span>
      {host &&
        createPortal(
          <button
            type="button"
            className={`cm-play${on ? " on" : ""}`}
            style={{ left: pos.left, top: pos.top }}
            aria-pressed={on}
            aria-label={on ? "3D 열림 멈추고 사진 보기" : `${methodName ?? "이 방식"} 여는 모습 3D로 보기`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (on) ctl.current?.stop();
              else ctl.current?.play();
            }}
          >
            {on ? (
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3h6v6H3z" /></svg>
            ) : (
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2 10 6l-6.5 3.8z" /></svg>
            )}
          </button>,
          host,
        )}
    </>
  );
}
