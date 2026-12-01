"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { designs, getMethod } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { COMPARE_MAX, useCompare } from "./compareStore";

/**
 * 비교함 — 화면 아래 가운데 작은 띠 (11/05 PM 레퍼런스). 담은 디자인 사진 · n/3 · 모두 빼기 · 비교하기.
 * 담은 게 없거나 비교 페이지에선 숨김. 떠 있는 동안 html.has-ctray → 모바일 상담 바 · 상담 버튼이 그 위로 비켜 감 (c.css)
 */
export default function CompareTray() {
  const { list, remove, clear } = useCompare();
  const path = usePathname() ?? "";
  const [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const show = list.length > 0 && !path.endsWith("/doors/compare") && !path.includes("/enterprise"); // 비교함은 소비자용

  useEffect(() => {
    document.documentElement.classList.toggle("has-ctray", show);
    return () => document.documentElement.classList.remove("has-ctray");
  }, [show]);

  // 11-25: 비교함이 화면 아래에서 차지하는 높이(--ctray-h) — 「맨 위로」 버튼 · 페이지 끝 여백이 그만큼 비켜 감(visual-1124.css)
  useEffect(() => {
    const el = box.current;
    const root = document.documentElement;
    if (!show || !el) {
      root.style.removeProperty("--ctray-h");
      return;
    }
    const fit = () => root.style.setProperty("--ctray-h", `${Math.max(0, Math.round(window.innerHeight - el.getBoundingClientRect().top))}px`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    const t = setTimeout(fit, 450); // 나타나는 효과가 끝난 뒤 한 번 더
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
      clearTimeout(t);
      root.style.removeProperty("--ctray-h");
    };
  }, [show, list.length]);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = () => {
      setFull(true);
      clearTimeout(t);
      t = setTimeout(() => setFull(false), 2400);
    };
    window.addEventListener("opk:compare-full", on);
    return () => {
      window.removeEventListener("opk:compare-full", on);
      clearTimeout(t);
    };
  }, []);

  if (!show) return null;
  const items = list.map((id) => {
    const [m, s] = id.split("/");
    return { id, d: designs.find((x) => x.method === m && x.slug === s), name: getMethod(m)?.name };
  });

  return (
    <div ref={box} key={list.length} className="ctray" role="region" aria-label="비교함">
      <ul className="ctray-items">
        {items.map(({ id, d, name }) =>
          d ? (
            <li key={id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(d.image.src)} alt={`${name} ${d.name}`} />
              <button type="button" onClick={() => remove(id)} aria-label={`${name} ${d.name} 빼기`}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 3l6 6M9 3 3 9" />
                </svg>
              </button>
            </li>
          ) : null,
        )}
      </ul>
      {/* 11-10: 담은 수 + 다음에 할 일 — 1개면 「하나 더 담으면」, 2개 이상이면 비교하기로 */}
      <p className="ctray-n">
        {full ? (
          <em>{COMPARE_MAX}개가 다 찼어요. 하나를 빼고 담아 주세요.</em>
        ) : (
          <>
            <span className="ctray-c" aria-label={`${COMPARE_MAX}개 중 ${list.length}개 담음`}>
              <b>{list.length}</b> / {COMPARE_MAX}
            </span>
            <span className="ctray-msg">{list.length < 2 ? "하나 더 담으면 나란히 비교할 수 있어요" : list.length < COMPARE_MAX ? "하나 더 담을 수 있어요" : "이제 나란히 비교해 보세요"}</span>
          </>
        )}
      </p>
      <button type="button" className="ctray-clear" onClick={clear}>
        모두 빼기
      </button>
      {list.length < 2 ? (
        <span className="ctray-go is-off" aria-disabled="true">
          비교하기
        </span>
      ) : (
        <Link href="/doors/compare" className="ctray-go">
          {list.length}개 비교하기
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5" /></svg>
        </Link>
      )}
    </div>
  );
}
