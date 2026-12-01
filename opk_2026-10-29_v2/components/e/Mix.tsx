import { Fragment } from "react";

/**
 * 산세리프 · 세리프 섞어 쓰기 + 글줄 안 이미지 (thinkthingthank.com 「MAKING [오브제] GOOD / Move [말풍선] Ment [사진]」 처럼)
 *  *별표* 사이 = Instrument Serif 이탤릭(<em className="ser">)
 *  [[경로]] 또는 [[경로|모양]] = 글자 높이에 맞춘 이미지 · 영상(.mp4). 모양: rect(기본) · wide · tall · circle · pill
 *  예: "Doors [[/media/doors/pocket-2.jpg|pill]] *that* move" — 이미지는 자리 잡기용, 나중에 경로만 바꾸면 된다
 */
const TOKEN = /(\[\[[^\]]+\]\])/;

function Inline({ token }: { token: string }) {
  const [src, shape = "rect"] = token.slice(2, -2).split("|");
  return (
    <span className={`e-inl e-inl-${shape}`} aria-hidden="true">
      {src.endsWith(".mp4") ? (
        <video src={src} autoPlay muted loop playsInline />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" />
      )}
    </span>
  );
}

export function mix(s: string) {
  return s.split(TOKEN).map((seg, j) =>
    seg.startsWith("[[") ? (
      <Inline key={j} token={seg} />
    ) : (
      <Fragment key={j}>
        {seg.split("*").map((part, i) =>
          i % 2 ? (
            <em key={i} className="ser">
              {part}
            </em>
          ) : (
            <Fragment key={i}>{part}</Fragment>
          ),
        )}
      </Fragment>
    ),
  );
}

/** 읽기용 글자만 (별표 · 이미지 표기 뺌) */
export const plain = (s: string) => s.replace(/\[\[[^\]]+\]\]/g, " ").replace(/\*/g, "").replace(/\s+/g, " ").trim();

type Tag = "h1" | "h2" | "h3" | "p";

/** 줄마다 아래에서 밀려 올라오는 제목 (모양 g.css .g-tt, 등장 GReveal) — 줄 안에서 mix() 표기를 쓴다 */
export function ETitle({ lines, as: T = "h2", className = "", label }: { lines: string[]; as?: Tag; className?: string; label?: string }) {
  return (
    <T className={`g-tt ${className}`} data-rv aria-label={label ?? plain(lines.join(" "))}>
      {lines.map((l, i) => (
        <span key={i} className="ln" style={{ ["--i" as string]: i }} aria-hidden="true">
          <span>{mix(l)}</span>
        </span>
      ))}
    </T>
  );
}
