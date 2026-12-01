"use client";

import { usePathname } from "next/navigation";
import { LANG, LANG_LIST, withLang } from "@/lib/lang";

/**
 * 언어 바꾸기 — KO · EN · 中文. 같은 페이지의 다른 언어 주소로 간다(/doors → /en/doors · /zh/doors).
 * 언어마다 root 레이아웃이 달라(<html lang>) 보통 <a> 로 새로 불러옴. 언어 복사본에선 usePathname 이 앞 /en · /zh 를 뗀 주소(i18n/nav).
 * 서브 위 막대(ShellChrome) · 홈 위 막대(page.tsx) · 모바일 메뉴(ShellMenu)에 들어감. 모양은 sub-shell.css(.lang-sw)
 */
export default function LangSwitch({ className = "" }: { className?: string }) {
  const path = usePathname() ?? "/";
  return (
    <nav className={`lang-sw ${className}`.trim()} aria-label="Language">
      {LANG_LIST.map((l) => (
        <a key={l.lang} href={withLang(path, l.lang)} hrefLang={l.html} lang={l.html} aria-current={l.lang === LANG ? "true" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
