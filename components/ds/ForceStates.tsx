"use client";

import { useEffect } from "react";

/**
 * 미리보기(iframe) 안 — 사이트 CSS 의 :hover / :focus-visible / :active 규칙을 그대로 복제해
 * .ds-hover / .ds-focus / .ds-active 클래스로도 걸리게 한다. 문서가 「올림 · 초점 · 누름」 상태를 실제 모양 그대로 나란히 보여 줄 수 있게.
 * (규칙을 다시 쓰지 않으므로 사이트 CSS 가 바뀌어도 그대로 따라감)
 */
const MAP: [RegExp, string][] = [
  [/:hover/g, ".ds-hover"],
  [/:focus-visible/g, ".ds-focus"],
  [/:focus-within/g, ".ds-focus"],
  [/:active/g, ".ds-active"],
];

function clone(rules: CSSRuleList, out: string[]) {
  for (const r of Array.from(rules)) {
    if (r instanceof CSSStyleRule) {
      if (!/:hover|:focus-visible|:focus-within|:active/.test(r.selectorText)) continue;
      let sel = r.selectorText;
      for (const [re, cls] of MAP) sel = sel.replace(re, cls);
      out.push(`${sel} { ${r.style.cssText} }`);
    } else if (r instanceof CSSMediaRule) {
      // (hover: hover) 처럼 마우스 화면에서만 걸리는 규칙도 미리보기에선 늘 보이게
      const inner: string[] = [];
      clone(r.cssRules, inner);
      if (!inner.length) continue;
      if (/hover|pointer/.test(r.conditionText)) out.push(...inner);
      else out.push(`@media ${r.conditionText} { ${inner.join("\n")} }`);
    } else if ("cssRules" in r && (r as CSSGroupingRule).cssRules) {
      clone((r as CSSGroupingRule).cssRules, out);
    }
  }
}

export default function ForceStates() {
  useEffect(() => {
    const run = () => {
      if (document.getElementById("ds-force-states")) return;
      const out: string[] = [];
      for (const s of Array.from(document.styleSheets)) {
        try {
          clone(s.cssRules, out);
        } catch {
          /* 다른 출처 CSS 는 건너뜀 */
        }
      }
      const el = document.createElement("style");
      el.id = "ds-force-states";
      el.textContent = out.join("\n");
      document.head.appendChild(el);
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
  }, []);
  return null;
}
