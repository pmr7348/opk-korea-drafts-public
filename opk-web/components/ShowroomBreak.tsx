"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * 문을 통과하자마자 보이는 완충 구간 — 둥근 카드 안에 쇼룸 사진.
 * 실제 파주 쇼룸 사진이 오면 public/media/showroom.jpg 만 교체하면 됩니다.
 */
const MEDIA: { type: "video"; src: string; poster: string } | { type: "image"; src: string } =
  { type: "image", src: "/media/showroom.jpg" };
// 영상으로 바꾸려면: { type: "video", src: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" }

export default function ShowroomBreak() {
  const vid = useRef<HTMLVideoElement>(null);
  // 화면에 보일 때만 재생
  useEffect(() => {
    const v = vid.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="flex min-h-[100svh] items-center bg-paper py-[96px]">
      <div className="container-x">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-[#e9ecef] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(76vh,760px)]">
          {MEDIA.type === "video" ? (
            <video ref={vid} src={MEDIA.src} poster={MEDIA.poster} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <img src={MEDIA.src} alt="OPK 파주 쇼룸" className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 p-7 md:p-12">
            <p className="text-[15px] font-medium tracking-[0.12em] text-white/80">SHOWROOM · 파주</p>
            <h2 className="mt-3 text-[30px] font-bold leading-[1.25] tracking-[-0.035em] text-white md:text-[44px]">직접 열어 보고<br />고르세요</h2>
            <Link href="/showroom#location" className="mt-7 inline-flex h-12 items-center gap-2 rounded-[14px] bg-white/20 px-6 text-[16px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/30">
              쇼룸 오시는 길
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
