"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * 디자인 비교함 (11/05 PM) — 「+ 비교」로 담은 디자인 id(`방식/디자인`)를 최대 3개, 이 브라우저에만 저장(localStorage).
 * 같은 탭은 사용자 이벤트로, 다른 탭은 storage 이벤트로 함께 갱신. 저장소가 막혀 있어도(사생활 보호 창 등) 이 탭 안에서는 동작한다.
 */
const KEY = "opk-compare";
const EVT = "opk:compare";
export const COMPARE_MAX = 3;
const EMPTY: string[] = [];

let cache: string[] | null = null;

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, COMPARE_MAX) : [];
  } catch {
    return cache ?? [];
  }
}

function write(v: string[]) {
  cache = v;
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* 저장이 막혀도 이 탭에서는 cache 로 동작 */
  }
  window.dispatchEvent(new Event(EVT));
}

function subscribe(cb: () => void) {
  const fromOtherTab = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = read();
    cb();
  };
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", fromOtherTab);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", fromOtherTab);
  };
}

const snapshot = () => (cache ??= read());
const serverSnapshot = () => EMPTY;

export function useCompare() {
  const list = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const has = useCallback((id: string) => list.includes(id), [list]);
  /** 담기 · 빼기. 이미 3개면 false (담지 못함) */
  const toggle = useCallback((id: string) => {
    const cur = snapshot();
    if (cur.includes(id)) {
      write(cur.filter((x) => x !== id));
      return true;
    }
    if (cur.length >= COMPARE_MAX) {
      window.dispatchEvent(new Event("opk:compare-full"));
      return false;
    }
    write([...cur, id]);
    return true;
  }, []);
  const remove = useCallback((id: string) => write(snapshot().filter((x) => x !== id)), []);
  const clear = useCallback(() => write([]), []);
  /** 11-20 QA(2단계 E): 「모두 빼기」 되돌리기 */
  const restore = useCallback((v: string[]) => write(v.slice(0, COMPARE_MAX)), []);
  return { list, has, toggle, remove, clear, restore };
}
