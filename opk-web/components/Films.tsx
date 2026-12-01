"use client";
import { useRef, useState } from "react";

type Film = { no: string; en: string; title: string; note: string; video?: string; poster: string; external?: string };

const FILMS: Film[] = [
  { no: "01", en: "PERFECT SYSTEM", title: "정밀함으로 완성한 움직임", note: "OPK Europe · 제품 필름", video: "/media/de/perfect-europe.mp4", poster: "/media/de/perfect-europe-poster.jpg" },
  { no: "02", en: "EIGHT APPLICATIONS", title: "하나의 디자인, 여덟 가지 열림", note: "영문 설명 · 시스템 구성", video: "/media/de/eight-applications.mp4", poster: "/media/de/eight-applications-poster.jpg" },
  { no: "03", en: "HARDWARE TECHNOLOGY", title: "기술을 만드는 사람들", note: "OPK Europe · 기업 필름(영어 자막)", poster: "/media/de/hardware-poster.jpg", external: "https://www.opkeurope.com/fileadmin/user_upload/%C3%9Cber_Uns/3574_1730977387_Video_in_Original_Quality_.mp4" },
];

/** Motion films — tab list + player, after the OPK DE demo "MOTION FILMS" section. */
export default function Films() {
  const [i, setI] = useState(0);
  const f = FILMS[i];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="relative aspect-video overflow-hidden bg-ink">
          {f.video ? (
            <video key={f.video} className="h-full w-full object-cover" src={f.video} poster={f.poster} controls playsInline preload="metadata" />
          ) : (
            <a href={f.external} target="_blank" rel="noreferrer" className="group block h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.poster} alt={f.title} className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center gap-3 bg-paper px-6 py-4 text-[18px] font-semibold text-ink">▶ 원본 영상 보기 ↗</span>
              </span>
            </a>
          )}
        </div>
        <p className="mt-4 text-[16px] text-paper/60">OPK Europe 원본 영상 및 영문 설명 영상입니다.</p>
      </div>
      <ol className="border-t border-paper/20 lg:col-span-4">
        {FILMS.map((x, k) => (
          <li key={x.no}>
            <button onClick={() => setI(k)} aria-pressed={i === k} className={`w-full border-b border-paper/20 py-6 text-left transition-colors ${i === k ? "text-paper" : "text-paper/55 hover:text-paper"}`}>
              <span className="eyebrow text-[13px] text-mint">{x.no} / {x.en}</span>
              <span className="mt-2 block text-[22px] font-semibold">{x.title}</span>
              <span className="mt-1 block text-[15px] text-paper/50">{x.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function BrandFilmButton() {
  const ref = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button onClick={() => ref.current?.showModal()} className="group inline-flex items-center gap-3 text-[17px] font-semibold text-paper">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/50 transition-colors group-hover:bg-paper group-hover:text-ink">▶</span>
        브랜드 필름 전체 보기
      </button>
      <dialog ref={ref} onClose={() => vid.current?.pause()} className="m-auto w-[min(1100px,92vw)] bg-ink p-0 backdrop:bg-ink/85">
        <div className="flex items-center justify-between px-5 py-3 text-paper">
          <span className="text-[16px] font-semibold">OPK Perfect System · 브랜드 필름</span>
          <button onClick={() => ref.current?.close()} className="h-10 px-3 text-[16px]" aria-label="닫기">닫기 ✕</button>
        </div>
        <video ref={vid} className="block aspect-video w-full" src="/media/de/perfect-europe.mp4" poster="/media/de/perfect-europe-poster.jpg" controls playsInline preload="none" />
      </dialog>
    </>
  );
}
