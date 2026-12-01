"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navSections, type Brand, type Section } from "@/content/site";

/** Brand logos — OPK KOREA (opk korea,.co.Ltd) / OPK DE (green · red mark) */
export function Logo({ brand = "korea", light, size = "md" }: { brand?: Brand; light?: boolean; size?: "md" | "lg" }) {
  if (brand === "de") {
    const w = size === "lg" ? "w-[130px]" : "w-[92px]";
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/media/de/opk-de-mark.png" alt="OPK DE" className={`block h-auto ${w}`} />;
  }
  const w = size === "lg" ? "w-[210px]" : "w-[158px]";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={light ? "/media/de/opk-korea-light.png" : "/media/de/opk-korea-dark.png"} alt="OPK KOREA" className={`block h-auto ${w}`} />;
}

export default function Header() {
  const pathname = usePathname();
  const nav = navSections;
  const [lang, setLang] = useState("KO");
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  // 메가메뉴 서브메뉴를 마우스 올린 메뉴 글자의 왼쪽 끝에 맞춤
  const [megaX, setMegaX] = useState(0);
  const megaRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = megaRef.current; if (!el) return;
    const max = window.innerWidth - el.offsetWidth - 24; // 오른쪽 화면 밖으로 넘치지 않게
    el.style.left = `${Math.max(24, Math.min(megaX, max))}px`;
  }, [open, megaX]);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const overlay = false; // 홈 히어로가 여백 있는 카드로 시작하므로 헤더는 항상 밝은 배경

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      if (open || mobile) {
        setVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY <= 60) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY + 8) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY - 8) {
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, mobile]);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);

  // 모바일 메뉴: 펼친 섹션(한 번에 하나) · 열려 있는 동안 본문 스크롤 잠금 · Esc 로 닫기
  const [mobileSec, setMobileSec] = useState<string | null>(null);
  const [mobileLang, setMobileLang] = useState(false);
  useEffect(() => {
    if (!mobile) { setMobileSec(null); setMobileLang(false); return; }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobile(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [mobile]);

  const transparent = overlay && !scrolled && !open && !mobile;
  const base = (path: string) => path.split(/[#?]/)[0];
  const active = (sec: Section) => sec.pages.some((p) => !p.soon && (pathname === base(p.path) || pathname.startsWith(base(p.path) + "/"))) || pathname === sec.href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[var(--ease-door)] ${visible ? "translate-y-0" : "-translate-y-full"}`}
      onMouseLeave={() => setOpen(null)}
    >
      <div className={`transition-colors duration-500 ${transparent ? "bg-transparent text-paper" : `text-[#191f28] ${open || mobile ? "bg-transparent" : "bg-white/90 backdrop-blur-md"}`}`}>
        <div className="container-x relative flex h-[72px] items-center gap-10">
          <Link href="/" className="shrink-0" aria-label="OPK 코리아 홈"><Logo light={transparent} /></Link>
          {/* 토스처럼 가운데 정렬 · 회색 글자, 현재/호버 메뉴만 진하게 */}
          <nav className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 items-stretch gap-2 lg:flex" aria-label="주 메뉴">
            {nav.map((s) => (
              <div key={s.id} className="relative flex" onMouseEnter={(e) => {
                const a = e.currentTarget.querySelector("a");
                if (a) setMegaX(a.getBoundingClientRect().left + parseFloat(getComputedStyle(a).paddingLeft));
                setOpen(s.id);
              }}>
                <Link href={s.href} className={`flex items-center px-4 text-[17px] font-medium tracking-[-0.02em] transition-colors ${active(s) || open === s.id ? "text-[#191f28]" : "text-[#8b95a1] hover:text-[#191f28]"}`}>
                  {s.title}
                </Link>
              </div>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {/* 언어 선택 (KOR ▾) */}
            <div className="relative hidden xl:block" onMouseLeave={() => setLangOpen(false)}>
              <button onClick={() => setLangOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={langOpen} className="flex h-10 items-center gap-1 rounded-[10px] px-3 text-[15px] font-medium text-[#333d4b] transition-colors hover:bg-[#f2f4f6]">
                {lang === "KO" ? "KOR" : "ENG"}
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden><path d="M2.5 4.5L6 8l3.5-3.5z" fill="currentColor" /></svg>
              </button>
              {langOpen && (
                <ul role="listbox" className="absolute right-0 top-full w-36 rounded-[14px] bg-white p-1.5 shadow-[0_8px_32px_rgba(0,23,51,.12)]">
                  {[["KO", "한국어"], ["EN", "English · 준비 중"]].map(([l, t]) => (
                    <li key={l}>
                      <button role="option" aria-selected={lang === l} disabled={l !== "KO"} onClick={() => { setLang(l); setLangOpen(false); }} className={`w-full rounded-[10px] px-3 py-2 text-left text-[15px] ${lang === l ? "font-semibold text-[#191f28]" : "text-[#8b95a1]"} enabled:hover:bg-[#f2f4f6]`}>{t}</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Link href="/company/opk-korea#contact" className="hidden h-10 items-center gap-1.5 rounded-[10px] px-3 text-[15px] font-medium text-[#333d4b] transition-colors hover:bg-[#f2f4f6] xl:flex">
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M5 2h3l1.5 4-2 1.2a10 10 0 005.3 5.3L14 10.5l4 1.5v3a2 2 0 01-2 2A14 14 0 013 4a2 2 0 012-2z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              대표 전화
            </Link>
            <Link href="/search" aria-label="검색" className="hidden h-10 w-10 items-center justify-center rounded-[10px] text-[#333d4b] transition-colors hover:bg-[#f2f4f6] md:flex">
              <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.6" /></svg>
            </Link>
            <Link href="/quote" className="ml-1 hidden h-10 items-center rounded-[10px] bg-[#f2f4f6] px-4 text-[15px] font-semibold text-[#333d4b] transition-colors hover:bg-[#e5e8eb] md:flex">견적 문의</Link>
            <button onClick={() => setMobile((v) => !v)} className="-mr-2 flex h-10 w-10 items-center justify-center lg:hidden" aria-label={mobile ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={mobile} aria-controls="mobile-menu">
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 top-0 h-[1.5px] w-6 bg-current transition-transform ${mobile ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-[1.5px] w-6 bg-current transition-transform ${mobile ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu — 토스처럼 흰 블러가 위에서 아래로 사라지는 그라데이션 */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mega"
            exit={{ opacity: 1, transition: { duration: 0.4 } }}
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[100svh] lg:block"
          >
            {/* 헤더부터 이어지는 하나의 블러 막. --r 로 위에서 아래로 천천히 펼쳐짐
                (부모에 clip/opacity/mask를 두면 블러가 깨져서 각 레이어에 직접 적용) */}
            {[
              "backdrop-blur-[28px]",
              "bg-[linear-gradient(to_bottom,#fff_0%,#fff_26%,rgba(255,255,255,.92)_40%,rgba(255,255,255,.6)_62%,rgba(255,255,255,.2)_85%,transparent_100%)]",
            ].map((cls) => (
              <motion.div
                key={cls}
                className={`absolute inset-0 ${cls}`}
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 calc(var(--r) * 45%), transparent calc(var(--r) * 100%))",
                  maskImage: "linear-gradient(to bottom, #000 0%, #000 calc(var(--r) * 45%), transparent calc(var(--r) * 100%))",
                }}
                initial={{ "--r": 0.08 } as never}
                animate={{ "--r": 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } as never}
                exit={{ "--r": 0.08, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } } as never}
              />
            ))}
            {nav.filter((s) => s.id === open).map((s) => {
              const pages = s.pages.filter((p) => !p.level);
              const cols: typeof pages[] = [];
              for (let i = 0; i < pages.length; i += 5) cols.push(pages.slice(i, i + 5));
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  ref={megaRef}
                  className="pointer-events-auto absolute top-0 flex w-max gap-20 pb-14 pt-[100px]"
                  style={{ left: megaX }}
                >
                  {cols.map((col, ci) => (
                    <div key={ci} className="min-w-[160px]">
                      <p className="mb-6 text-[14px] font-medium text-[#8b95a1]">{ci === 0 ? s.desc : "\u00a0"}</p>
                      <ul className="flex flex-col gap-4">
                        {col.map((p) => (
                          <li key={p.id}>
                            {p.soon ? (
                              <span className="text-[17px] font-medium text-[#b0b8c1]">{p.title} <span className="text-[13px]">준비 중</span></span>
                            ) : (
                              <Link href={p.path} onClick={() => setOpen(null)} className="text-[17px] font-medium text-[#333d4b] transition-colors hover:text-[#191f28] hover:underline hover:underline-offset-4">
                                {p.title}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu — 토스처럼 페이지 위에 흰 블러 막을 덮고, 큰 메뉴 + 셰브런 아코디언, 하단에 언어 · CTA */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            key="mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } }}
            className="fixed inset-0 -z-10 flex h-[100dvh] flex-col bg-white/80 text-[#191f28] backdrop-blur-[36px] backdrop-saturate-150 lg:hidden"
          >
            <nav aria-label="모바일 메뉴" className="container-x flex-1 overflow-y-auto pb-6 pt-[88px]">
              <ul>
                {nav.map((s, i) => {
                  const pages = s.pages.filter((p) => !p.level);
                  const expandable = pages.length > 1;
                  const isOpen = mobileSec === s.id;
                  return (
                    <motion.li
                      key={s.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.05 + i * 0.04, ease: [0.22, 1, 0.36, 1] } }}
                    >
                      {expandable ? (
                        <button
                          onClick={() => setMobileSec(isOpen ? null : s.id)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between py-[14px] text-left text-[22px] font-bold tracking-[-0.02em] text-[#333d4b]"
                        >
                          {s.title}
                          <svg viewBox="0 0 24 24" className={`h-6 w-6 text-[#8b95a1] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden>
                            <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      ) : (
                        <Link href={s.href} className="flex items-center justify-between py-[14px] text-[22px] font-bold tracking-[-0.02em] text-[#333d4b]">
                          {s.title}
                        </Link>
                      )}
                      <AnimatePresence initial={false}>
                        {expandable && isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                            exit={{ height: 0, opacity: 0, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } }}
                            className="overflow-hidden"
                          >
                            <ul className="pb-3 pt-1">
                              {pages.map((p) => (
                                <li key={p.id}>
                                  {p.soon ? (
                                    <span className="block py-2.5 text-[17px] font-medium text-[#b0b8c1]">{p.title} <span className="text-[13px]">준비 중</span></span>
                                  ) : (
                                    <Link href={p.path} className={`block py-2.5 text-[17px] font-medium ${pathname === base(p.path) ? "text-[#191f28]" : "text-[#6b7684]"}`}>
                                      {p.title}
                                    </Link>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] } }}
              className="container-x flex flex-col items-start gap-4 pb-[max(24px,env(safe-area-inset-bottom))]"
            >
              {/* 언어 선택 (KOR ▾) — 위로 열림 */}
              <div className="relative">
                <button onClick={() => setMobileLang((v) => !v)} aria-haspopup="listbox" aria-expanded={mobileLang} className="flex h-10 items-center gap-1 px-4 text-[16px] font-medium text-[#333d4b]">
                  {lang === "KO" ? "KOR" : "ENG"}
                  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${mobileLang ? "rotate-180" : ""}`} aria-hidden><path d="M2.5 4.5L6 8l3.5-3.5z" fill="currentColor" /></svg>
                </button>
                {mobileLang && (
                  <ul role="listbox" className="absolute bottom-full left-0 mb-1 w-40 rounded-[14px] bg-white p-1.5 shadow-[0_8px_32px_rgba(0,23,51,.12)]">
                    {[["KO", "한국어"], ["EN", "English · 준비 중"]].map(([l, t]) => (
                      <li key={l}>
                        <button role="option" aria-selected={lang === l} disabled={l !== "KO"} onClick={() => { setLang(l); setMobileLang(false); }} className={`w-full rounded-[10px] px-3 py-2 text-left text-[15px] ${lang === l ? "font-semibold text-[#191f28]" : "text-[#8b95a1]"}`}>{t}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {/* CTA 알약 버튼 — 토스 '앱 다운로드' 자리 */}
              <Link href="/quote" className="flex h-[52px] items-center gap-3 rounded-full bg-white/70 pl-6 pr-2 text-[16px] font-semibold text-[#191f28] shadow-[inset_0_0_0_1px_rgba(0,23,51,.06)]">
                견적 문의
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#191f28] text-white">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
