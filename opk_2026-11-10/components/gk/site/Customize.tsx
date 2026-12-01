"use client";

import { SubCta } from "@/components/gk/site/SubBtn";
import { useMemo, useState } from "react";
import { options, type Design } from "@/content/gk/site";
import { OPTION_IMPACT } from "@/content/gk/designGuide";
import DoorPreview from "./DoorPreview";

type Key = (typeof options)[number]["key"];

/**
 * 11-17: 맞춤 모달 본문 — 왼쪽 실사 미리보기(Blender 층 겹치기) · 오른쪽 옵션(이 칸만 스크롤) · 아래 고정 띠(바꾼 점 · 영향 · 상담 신청).
 * 미리보기 층: 방 + 유리(base-유리) → 프레임 + 간살(frame-색-간살) → 손잡이(handle-…). 같은 카메라라 겹치면 한 장의 사진.
 * 층 사진이 없는 조합은 예전 2D 도식(DoorPreview).
 */
const FRAME = { "밀크 화이트": "milk-white", "라이트 그레이": "light-grey", 실버: "silver", "샌드 베이지": "sand-beige", 아이보리: "ivory", "다크 브라운": "dark-brown", 차콜: "charcoal", 블랙: "black" } as Record<string, string>;
const GLASS = { "투명 유리": "clear", "샤틴(불투명) 유리": "satin", "브론즈 유리": "bronze", "플루트(물결) 유리": "flute", 아트글라스: "art" } as Record<string, string>;
const PAT = { "간살 없음": "none", "가로 간살 2개": "h2", "세로 간살 3개": "v3", "격자 간살": "grid" } as Record<string, string>;
const SMART_ICON: Record<string, React.ReactNode> = {
  리모컨: <path d="M9 3h6v18H9zM12 7v.01M11 11h2M11 14h2" />,
  "앱으로 열고 닫기": <path d="M7 3h10v18H7zM11 18h2M9 9a4 4 0 0 1 6 0M10.5 11.5a1.8 1.8 0 0 1 3 0" />,
  "모션 센서": <path d="M12 12v.01M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M6 6a8.5 8.5 0 0 0 0 12M18 6a8.5 8.5 0 0 1 0 12" />,
};

function PhotoPreview({ frame, glass, handle, pattern, smart }: { frame: string; glass: string; handle: string; pattern: string; smart: string[] }) {
  const f = FRAME[frame], g = GLASS[glass], p = PAT[pattern];
  if (!f || !g || !p) return <DoorPreview frame={frame} glass={glass} handle={handle} pattern={pattern} smart={smart} />;
  const h = handle === "일자 손잡이" ? `handle-bar-${f}` : handle === "매립 손잡이" ? "handle-recessed" : "handle-none";
  const layers = [`base-${g}`, `frame-${f}-${p}`, h];
  return (
    <figure className="czm-photo">
      {layers.map((l) => (
        // key 가 바뀌면 새 층이 부드럽게 나타난다
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l} src={`/media/custom/${l}.webp`} alt="" draggable={false} />
      ))}
      {smart.length > 0 && (
        <ul className="czm-smart" aria-label="스마트 기능">
          {smart.map((s) => (
            <li key={s}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{SMART_ICON[s]}</svg>
              {s}
            </li>
          ))}
        </ul>
      )}
      <figcaption>
        문짝 한 장 미리보기 / {frame} / {glass} / {handle} / {pattern}
      </figcaption>
    </figure>
  );
}

export default function Customize({ design, methodName }: { design: Design; methodName: string }) {
  const [sel, setSel] = useState<Record<Key, string[]>>({
    frame: [design.base.frame],
    glass: [design.base.glass],
    handle: [design.base.handle],
    pattern: [design.base.pattern],
    smart: [],
  });

  const toggle = (key: Key, name: string, multi?: boolean) =>
    setSel((s) => {
      if (!multi) return { ...s, [key]: [name] };
      const has = s[key].includes(name);
      return { ...s, [key]: has ? s[key].filter((n) => n !== name) : [...s[key], name] };
    });

  const changed = (key: Key) => (key === "smart" ? sel.smart.length > 0 : sel[key][0] !== design.base[key as "frame"]);
  const changes = options.filter((o) => changed(o.key));
  // 영향 문구를 낱말로 쪼개 겹치지 않게 (「가격 변동 있음」·「가격 변동」 → 「가격 변동」)
  // 11-19 04 #38: 바꾼 옵션만 영향에 넣음 (바꾸지 않은 이 디자인 값까지 「가격이 올라요」로 나오던 것)
  const impacts = Array.from(new Set(changes.flatMap((o) => (o.key === "smart" ? sel.smart : sel[o.key].filter((n) => n !== design.base[o.key as "frame"]))).flatMap((n) => (OPTION_IMPACT[n] ?? "").split(" / ")).filter(Boolean)));

  const href = useMemo(() => {
    const q = new URLSearchParams({
      door: `${methodName} / ${design.name}`,
      opts: options.map((o) => `${o.label}: ${sel[o.key].length ? sel[o.key].join(", ") : "없음"}`).join(" / "),
    });
    return `/showroom/consult?${q.toString()}`;
  }, [sel, design.name, methodName]);

  const reset = () => setSel({ frame: [design.base.frame], glass: [design.base.glass], handle: [design.base.handle], pattern: [design.base.pattern], smart: [] });

  return (
    <>
      <div className="czm-body">
        <div className="czm-left">
          <PhotoPreview frame={sel.frame[0]} glass={sel.glass[0]} handle={sel.handle[0]} pattern={sel.pattern[0]} smart={sel.smart} />
        </div>
        <div className="czm-opts" data-lenis-prevent>
          {options.map((o) => (
            <div className="czm-group" key={o.key}>
              <h3>
                {o.label}
                <span>
                  {o.multi ? (sel[o.key].length ? sel[o.key].join(", ") : "여러 개 고를 수 있어요") : sel[o.key][0]}
                  {o.key !== "smart" && changed(o.key) && <em> / 바꿈</em>}
                </span>
              </h3>
              <div className="czm-chips" role="group" aria-label={o.label}>
                {o.items.map((it) => (
                  <button key={it.name} type="button" className="czm-chip" aria-pressed={sel[o.key].includes(it.name)} onClick={() => toggle(o.key, it.name, o.multi)}>
                    {it.swatch && <span className="czm-sw" style={{ background: it.swatch }} />}
                    <span>{it.name}</span>
                    {OPTION_IMPACT[it.name] && <em>{OPTION_IMPACT[it.name]}</em>}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="czm-note">옵션에 따라 가격과 제작 기간이 달라져요. 고른 구성은 상담 신청서에 그대로 담기고, 창을 닫으면 처음 구성으로 돌아가요. 실제 색과 유리는 상담 때 샘플로 보여 드려요.</p>
        </div>
      </div>
      <div className="czm-foot" aria-live="polite">
        <div className="czm-sum">
          <b>{changes.length ? `${design.name} 구성에서 ${changes.length}가지를 바꿨어요` : `${design.name} 구성 그대로예요`}</b>
          <span>{changes.length ? changes.map((o) => (o.key === "smart" ? `${o.label}: ${sel.smart.join(", ")}` : `${o.label}: ${design.base[o.key as "frame"]} → ${sel[o.key][0]}`)).join(" / ") : "옵션을 고르면 바뀌는 점이 여기에 나와요"}</span>
          {impacts.length > 0 && <em>{impacts.join(" / ")}</em>}
          {changes.length > 0 && (
            <button type="button" className="czm-reset" onClick={reset}>
              처음 구성으로
            </button>
          )}
        </div>
        <SubCta href={href}>상담 신청</SubCta>
      </div>
    </>
  );
}
