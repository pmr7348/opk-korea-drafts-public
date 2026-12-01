"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
  const show = list.length > 0 && !path.endsWith("/doors/compare") && !path.includes("/enterprise"); // 비교함은 소비자용

  useEffect(() => {
    document.documentElement.classList.toggle("has-ctray", show);
    return () => document.documentElement.classList.remove("has-ctray");
  }, [show]);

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
    <div className="ctray" role="region" aria-label="비교함">
      <ul className="ctray-items">
        {items.map(({ id, d, name }) =>
          d ? (
            <li key={id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(d.image.src)} alt={`${name} ${d.name}`} />
              <button type="button" onClick={() => remove(id)} aria-label={`${d.name} 빼기`}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 3l6 6M9 3 3 9" />
                </svg>
              </button>
            </li>
          ) : null,
        )}
      </ul>
      <p className="ctray-n">
        {full ? (
          <em>최대 {COMPARE_MAX}개까지 담을 수 있어요</em>
        ) : (
          <>
            <b>{list.length}</b> / {COMPARE_MAX}
          </>
        )}
      </p>
      <button type="button" className="ctray-clear" onClick={clear}>
        모두 빼기
      </button>
      <Link href="/doors/compare" className="ctray-go">
        비교하기
      </Link>
    </div>
  );
}
