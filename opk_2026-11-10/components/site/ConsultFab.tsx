"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { contact } from "@/content/site";

/** 오른쪽 아래 상담 버튼 1개 (전화 · 카카오 · 상담 신청). 진입 팝업은 쓰지 않는다.
 * 11-06 이식: 시안 13처럼 홈에서만 — 서브는 비교함 · 상세 고정 상담 바(DetailBar)와 겹치지 않게 */
const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
  </svg>
);

export default function ConsultFab() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // 11-16: 마우스가 버튼에서 위 메뉴로 가는 사이 잠깐 벗어나도 바로 닫히지 않게 — 닫기를 0.4초 늦추고, 다시 들어오면 취소
  const closeT = useRef(0);
  const hoverOpen = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(closeT.current);
    setOpen(true);
  };
  const hoverClose = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(closeT.current);
    closeT.current = window.setTimeout(() => setOpen(false), 400);
  };
  useEffect(() => () => window.clearTimeout(closeT.current), []);
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // 11-16: 엔터프라이즈(파트너 문의 페이지 빼고)에도 — 그쪽은 파트너 문의 · 자료실 · 전화
  const ent = path.startsWith("/enterprise");
  if (path !== "/" && !(ent && path !== "/enterprise/contact")) return null;
  // 11-19 문구 검수 04-11: 소비자 쪽은 전화 · 카카오가 없으면 펼쳐도 항목이 1개뿐 → 바로 상담 신청으로 이동
  if (!ent && !contact.kakao && !contact.phone)
    return (
      <div className="fab">
        <Link href="/showroom/consult" className="fab-main">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
          상담 신청
        </Link>
      </div>
    );
  return (
    <div
      className={`fab${open ? " open" : ""}`}
      ref={ref}
      onMouseEnter={hoverOpen}
      onMouseLeave={hoverClose}
    >
      {/* 11-10: PC 는 올리면 위 버튼들이 하나씩 튀어나옴 (모바일은 눌러서) */}
      {(
        <div className="fab-menu" id="fab-menu" aria-hidden={!open}>
          {/* 11-16: 원형 아이콘만 — 올리면 왼쪽에 작은 설명(.fab-tip) */}
          {ent && (
            <Link href="/enterprise/resources" className="fab-ico" aria-label="자료실 / 카탈로그" onClick={() => setOpen(false)}>
              <span className="fab-tip" aria-hidden="true">자료실 / 카탈로그</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M14 3v5h5M9 13h7M9 17h5" />
              </svg>
            </Link>
          )}
          <Link href={ent ? "/enterprise/contact" : "/showroom/consult"} className="fab-ico" aria-label={ent ? "파트너 문의" : "상담 신청"} onClick={() => setOpen(false)}>
            <span className="fab-tip" aria-hidden="true">{ent ? "파트너 문의 / 샘플 / 견적" : "상담 신청"}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
          </Link>
          {!ent && contact.kakao && (
          <a href={contact.kakao ?? "#"} className="fab-ico fab-kakao" aria-label="카카오톡 상담">
            <span className="fab-tip" aria-hidden="true">카카오톡 상담</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 6l-1 3.6c-.1.3.3.6.6.4l4.2-2.8c.3 0 .7.1 1 .1 5 0 9-3.1 9-7s-4-7.3-9-7.3z" />
            </svg>
          </a>
          )}
          {/* 11-16: 번호 · 채널이 없으면 아이콘을 아예 안 보임(「확인 중」 같은 글 없이) */}
          {contact.phone ? (
            <a href={`tel:${contact.phone}`} className="fab-ico" aria-label={`전화 ${contact.phone}`}>
              <span className="fab-tip" aria-hidden="true">전화 {contact.phone}</span>
              <PhoneIcon />
            </a>
          ) : null}
        </div>
      )}
      <button className="fab-main" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="fab-menu">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
        )}
        {ent ? "문의" : "상담 신청"}
      </button>
    </div>
  );
}
