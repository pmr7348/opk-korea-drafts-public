"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * 상세 페이지 모바일 아래 고정 바 (≤900px) — 「차콜 그리드 · 이 디자인으로 상담」.
 * 머리를 지나 내려오면 나타나고, 맺음 띠(.sbr-band)나 푸터가 보이면 숨는다(같은 버튼이 두 번 보이지 않게).
 * 본문 감싸개에 transform 이 있어 fixed 가 화면 기준이 아니게 되므로 body 에 바로 붙인다(portal).
 */
export default function DetailBar({ k, name, href, label }: { k: string; name: string; href: string; label: string }) {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    const seen = new Set<Element>(); // 지금 화면에 보이는 띠 · 푸터
    const check = () => {
      setOn(window.scrollY > window.innerHeight * 0.8 && seen.size === 0);
      // 11-20: 쇼룸 띠 · 푸터가 보이면 떠 있는 「내 문 맞춰 보기」도 숨김(html.dbar-end) — 푸터 위에 혼자 떠 있던 것
      document.documentElement.classList.toggle("dbar-end", seen.size > 0);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      check();
    });
    document.querySelectorAll(".sbr-band, .sub-rw, footer") /* 03 #35: 지금 쇼룸 띠는 .sub-rw — 띠의 [상담 신청]과 두 번 보이지 않게 */.forEach((el) => io.observe(el));
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      document.documentElement.classList.remove("dbar-end");
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-dbar", on);
    return () => document.documentElement.classList.remove("has-dbar");
  }, [on]);

  if (!ready) return null;
  return createPortal(
    <div className={`dbar${on ? " on" : ""}`} aria-hidden={!on}>
      <p>
        <small>{k}</small>
        <b>{name}</b>
      </p>
      <Link href={href} tabIndex={on ? 0 : -1}>
        {label}
        <span aria-hidden="true">→</span>
      </Link>
    </div>,
    document.body,
  );
}
