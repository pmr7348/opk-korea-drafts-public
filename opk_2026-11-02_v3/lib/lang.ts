/**
 * 지금 페이지 언어 (10-29 PM 언어팩). 원본은 "ko" — scripts/i18n-gen.cjs 가 영어 · 중국어 복사본에서 이 값을 "en" · "zh" 로 바꿈.
 * 주소: 한국어 / · 영어 /en/… · 중국어(간체) /zh/…
 */
export type Lang = "ko" | "en" | "zh";
export const LANG: Lang = "ko";
export const LANG_LIST: { lang: Lang; label: string; html: string; prefix: string }[] = [
  { lang: "ko", label: "KO", html: "ko", prefix: "" },
  { lang: "en", label: "EN", html: "en", prefix: "/en" },
  { lang: "zh", label: "中文", html: "zh-Hans", prefix: "/zh" },
];
/** 앞의 /en · /zh 를 뗀 주소 */
export const stripLang = (p: string) => p.replace(/^\/(en|zh)(?=\/|$|\?|#)/, "") || "/";
/** 이 언어 주소로: "/doors" → "/en/doors" */
export const withLang = (href: string, lang: Lang = LANG) => {
  const pre = LANG_LIST.find((l) => l.lang === lang)!.prefix;
  if (!pre || !href.startsWith("/") || href.startsWith("//")) return href;
  const m = href.match(/^\/([^?#]*)(.*)$/)!;
  return `${pre}${m[1] ? "/" + m[1] : ""}${m[2]}`;
};
