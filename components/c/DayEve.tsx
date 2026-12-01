"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { eveningOf } from "@/content/evening";
import { thumb } from "@/components/site/thumb";

/**
 * 11-24: 문 사진 아침 / 저녁 — 레퍼런스(opk-prototype 홈 「우리 집 어디에 달까요?」) 결
 * 한 곳에서 고르면 사이트의 다른 토글도 같이 바뀌고(같은 탭 안 이벤트 · 다른 탭은 storage), 다음 방문에도 기억(localStorage)
 * 저녁 사진은 처음 저녁을 고를 때만 받고, 그 뒤엔 낮 사진 위에 겹쳐 두고 서서히 바꿈
 */
type T = "day" | "eve";
const KEY = "opk-time";
const EV = "opk-time";
const read = (): T => {
  try {
    return localStorage.getItem(KEY) === "eve" ? "eve" : "day";
  } catch {
    return "day";
  }
};
const sub = (cb: () => void) => {
  window.addEventListener(EV, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EV, cb);
    window.removeEventListener("storage", cb);
  };
};
export const useDayEve = () => useSyncExternalStore(sub, read, () => "day" as T);
const setTime = (v: T) => {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event(EV));
};

// SEED 탭 부품이 넣는 aria-controls 를 지우려면 null (undefined 는 SEED 값이 남음)
const NO_PANEL = null as unknown as string;

export function DayEveToggle({ className = "" }: { className?: string }) {
  const t = useDayEve();
  return (
    <ChipTabsRoot className={`dl-chiptabs de-toggle ${className}`} value={t} onValueChange={(v) => setTime(v === "eve" ? "eve" : "day")} variant="neutralSolid" size="medium">
      <ChipTabsList aria-label="사진 시간">
        {/* 11-27: 탭 패널이 따로 없고 사이트 사진 전체가 바뀌는 토글 — 없는 패널을 가리키던 aria-controls 를 뺌(a11y-issues-1126) */}
        <ChipTabsTrigger value="day" aria-controls={NO_PANEL}>
          아침
        </ChipTabsTrigger>
        <ChipTabsTrigger value="eve" aria-controls={NO_PANEL}>
          저녁
        </ChipTabsTrigger>
      </ChipTabsList>
    </ChipTabsRoot>
  );
}

/** 낮 사진 + (저녁이면) 저녁 사진 겹침. small=true 면 카드용 작은 사진(thumb) */
export function DayEveImg({ src, alt = "", small = true, loading = "lazy" }: { src: string; alt?: string; small?: boolean; loading?: "lazy" | "eager" }) {
  const t = useDayEve();
  const eve = eveningOf(src);
  const s = (x: string) => (small ? thumb(x) : x);
  // 한 번 저녁을 고르면 저녁 사진을 계속 겹쳐 두고 투명도로만 바꿈(아침으로 돌아갈 때도 서서히)
  const [keep, setKeep] = useState(false);
  useEffect(() => {
    if (t === "eve") setKeep(true);
  }, [t]);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s(src)} alt={alt} loading={loading} decoding="async" />
      {eve && (keep || t === "eve") && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`de-eve${t === "eve" ? " on" : ""}`} src={s(eve)} alt="" decoding="async" />
      )}
    </>
  );
}
