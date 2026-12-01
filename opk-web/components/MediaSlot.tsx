import type { ReactNode } from "react";
import type { DoorKind } from "@/content/products";
import DoorArt from "./DoorArt";
import { SHOW_DRAFT } from "@/content/draft";

type Props = {
  kind?: "video" | "image";
  label: string;
  tone?: "light" | "dark";
  className?: string;
  door?: DoorKind;
  open?: number;
  src?: string; // real asset path — when set, the placeholder is replaced
  poster?: string;
  children?: ReactNode;
};

/**
 * Swappable media placeholder. Put a file path in `src` (content data) to replace it with the real
 * video or image; until then it shows a line drawing and a label describing the asset needed.
 * The label and "교체 예정" badge are production notes, shown only while SHOW_DRAFT is on.
 */
export default function MediaSlot({ kind = "image", label, tone = "light", className = "", door, open, src, poster, children }: Props) {
  const dark = tone === "dark";
  if (src) {
    return (
      <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
        {kind === "video" ? (
          <video className="h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="h-full w-full object-cover" src={src} alt={label} />
        )}
        {children}
      </div>
    );
  }
  return (
    <div className={`slot-grid ${className.includes("absolute") ? "" : "relative"} overflow-hidden ${dark ? "bg-ink-2 text-paper" : "bg-paper-2 text-ink"} ${className}`}>
      {door && (
        <div className="absolute inset-0 flex items-center justify-center p-[8%]">
          <DoorArt kind={door} open={open} tone={tone} className="h-full max-h-full w-auto" />
        </div>
      )}
      {SHOW_DRAFT && (<>
      <div className={`pointer-events-none absolute left-4 top-4 flex items-center gap-2 eyebrow text-[12px] ${dark ? "text-paper/60" : "text-stone"}`}>
        {kind === "video" ? (
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
            <svg viewBox="0 0 10 10" className="h-2 w-2"><path d="M3 2l5 3-5 3z" fill="currentColor" /></svg>
          </span>
        ) : (
          <span className="h-2 w-2 border border-current" />
        )}
        {kind === "video" ? "Video" : "Image"}
      </div>
      <div className={`pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-[14px] ${dark ? "text-paper/55" : "text-stone"}`}>
        <span>{label}</span>
        <span className="shrink-0 eyebrow text-[12px]">교체 예정</span>
      </div>
      </>)}
      {children}
    </div>
  );
}
