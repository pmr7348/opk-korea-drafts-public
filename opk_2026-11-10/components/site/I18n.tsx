"use client";

import { useEffect } from "react";

/**
 * 11-16: 사이트 번역(English · 中文) — 한국어로 그린 화면의 글자를 사전(public/i18n/en.json · zh.json)으로 바꿔 끼움.
 * - 고른 언어는 localStorage "opk-lang" (ko · en · zh). 주소에 ?lang=en 도 됨.
 * - 글 조각(텍스트 노드) · alt · aria-label · placeholder · title 과 문서 제목을 바꾸고,
 *   나중에 생기는 글(메뉴 · 검색 결과 · 탭 등)은 MutationObserver 로 따라가며 바꿈.
 * - 처음 그릴 때 한국어가 깜빡이지 않게 루트 레이아웃의 짧은 스크립트가 html.i18n-wait 로 잠깐 가려 둠 → 바꾼 뒤 풂.
 * - 11-16: 언어를 바꿀 때 새로 불러오지 않음(로딩 화면이 다시 뜨지 않게) — 바꾼 글의 한국어 원문을 기억해 두었다가
 *   한국어로 돌리거나 다른 언어로 다시 바꿈. setLang() 은 "opk:lang" 이벤트만 보냄.
 * - 사전에 없는 글은 한국어 그대로 둠(빠진 것은 window.__opkMissing 에 모음).
 */
export type Lang = "ko" | "en" | "zh";
const KEY = "opk-lang";
const KO = /[가-힣]/;
const ATTRS = ["alt", "aria-label", "placeholder", "title"] as const;
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

export function getLang(): Lang {
  if (typeof window === "undefined") return "ko";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "zh" || q === "ko") {
      localStorage.setItem(KEY, q);
      return q;
    }
    const v = localStorage.getItem(KEY);
    return v === "en" || v === "zh" ? v : "ko";
  } catch {
    return "ko";
  }
}

/** 새로 불러오지 않고 그 자리에서 바꿈 */
export function setLang(l: Lang) {
  try {
    localStorage.setItem(KEY, l);
  } catch {}
  const u = new URL(location.href);
  if (u.searchParams.has("lang")) {
    u.searchParams.delete("lang");
    history.replaceState(history.state, "", u.toString());
  }
  window.dispatchEvent(new CustomEvent<Lang>("opk:lang", { detail: l }));
}

type Dict = Record<string, string>;
declare global {
  interface Window {
    __opkMissing?: Set<string>;
  }
}

// 바꾼 글의 한국어 원문 — 한국어로 되돌리거나 다른 언어로 다시 바꿀 때 씀
const origText = new WeakMap<Text, string>();
const origAttr = new WeakMap<Element, Partial<Record<(typeof ATTRS)[number], string>>>();
let origTitle: string | null = null;
const dicts: Partial<Record<Lang, Promise<Dict>>> = {};
const loadDict = (l: Lang) => (dicts[l] ??= fetch(`/i18n/${l}.json`, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));

function translator(dict: Dict) {
  const missing = (window.__opkMissing = window.__opkMissing ?? new Set());
  const tr = (raw: string): string | null => {
    if (!KO.test(raw)) return null;
    const k = norm(raw);
    const v = dict[k];
    if (v === undefined) {
      missing.add(k);
      return null;
    }
    const lead = raw.match(/^\s*/)![0];
    const trail = raw.match(/\s*$/)![0];
    return lead + v + trail;
  };
  const doText = (t: Text) => {
    const p = t.parentElement;
    if (!p || p.closest("script,style,textarea,[data-no-i18n]")) return;
    // 지금 한국어가 들어 있으면 그게 원문(React 가 새로 그린 글 포함), 아니면 기억해 둔 원문으로 다시 번역 (다른 언어로 바꿀 때)
    const src = KO.test(t.data) ? t.data : origText.get(t);
    if (src === undefined) return;
    const v = tr(src);
    if (v === null) return;
    origText.set(t, src);
    if (v !== t.data) t.data = v;
  };
  const doEl = (el: Element) => {
    const saved = origAttr.get(el);
    for (const a of ATTRS) {
      const cur = el.getAttribute(a);
      if (!cur) continue;
      const src = KO.test(cur) ? cur : saved?.[a];
      if (src === undefined) continue;
      const v = tr(src);
      if (v === null) continue;
      const rec = origAttr.get(el) ?? {};
      rec[a] = src;
      origAttr.set(el, rec);
      if (el.getAttribute(a) !== v.trim()) el.setAttribute(a, v.trim());
    }
  };
  const walk = (root: Node) => {
    if (root.nodeType === 3) return doText(root as Text);
    if (root.nodeType !== 1) return;
    const el = root as Element;
    if (el.closest("script,style,[data-no-i18n]")) return;
    doEl(el);
    el.querySelectorAll("*").forEach(doEl);
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) doText(n as Text);
  };
  const title = () => {
    const src = KO.test(document.title) ? document.title : origTitle;
    if (src === null) return;
    const v = tr(src);
    if (v === null) return;
    origTitle = src;
    document.title = v;
  };
  return { walk, title };
}

/** 한국어로 되돌림 — 기억해 둔 원문으로 */
function restore() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const o = origText.get(n as Text);
    if (o !== undefined) {
      (n as Text).data = o;
      origText.delete(n as Text);
    }
  }
  document.body.querySelectorAll("*").forEach((el) => {
    const rec = origAttr.get(el);
    if (!rec) return;
    for (const [a, v] of Object.entries(rec)) if (v !== undefined) el.setAttribute(a, v);
    origAttr.delete(el);
  });
  if (origTitle !== null) {
    document.title = origTitle;
    origTitle = null;
  }
}

export default function I18n() {
  useEffect(() => {
    const html = document.documentElement;
    const done = () => html.classList.remove("i18n-wait");
    let mo: MutationObserver | null = null;
    let token = 0;

    const apply = (lang: Lang) => {
      const my = ++token;
      mo?.disconnect();
      mo = null;
      html.classList.remove("lang-en", "lang-zh");
      if (lang === "ko") {
        html.lang = "ko";
        restore();
        return done();
      }
      html.lang = lang === "zh" ? "zh-CN" : "en";
      html.classList.add(`lang-${lang}`);
      loadDict(lang).then((dict) => {
        if (my !== token) return; // 그 사이 다른 언어를 고름
        const t = translator(dict);
        t.walk(document.body);
        t.title();
        done();
        let queued: Node[] = [];
        let timer = 0;
        const flush = () => {
          timer = 0;
          if (my !== token) return; // 이미 다른 언어로 바뀜 — 늦게 도착한 바꾸기는 버림
          const list = queued;
          queued = [];
          list.forEach((n) => n.isConnected && t.walk(n));
          t.title();
        };
        mo = new MutationObserver((recs) => {
          for (const r of recs) {
            if (r.type === "childList") r.addedNodes.forEach((n) => queued.push(n));
            else queued.push(r.target);
          }
          if (!timer) timer = window.setTimeout(flush, 0);
        });
        mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
        const titleEl = document.querySelector("title");
        if (titleEl) mo.observe(titleEl, { childList: true, characterData: true, subtree: true });
      });
    };

    apply(getLang());
    const onLang = (e: Event) => apply((e as CustomEvent<Lang>).detail);
    window.addEventListener("opk:lang", onLang);
    const safety = window.setTimeout(done, 2500);
    return () => {
      token++;
      window.clearTimeout(safety);
      window.removeEventListener("opk:lang", onLang);
      mo?.disconnect();
    };
  }, []);
  return null;
}
