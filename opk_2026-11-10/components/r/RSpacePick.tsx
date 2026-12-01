"use client";

import { useState, type ReactNode } from "react";
import Btn from "./Btn";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 11-16 홈: 「같은 문도, 공간이 바뀌면 달라 보입니다」 — 스크롤로 넘기던 공간 구간(RSpaces)을
 * 공간 아이콘 버튼으로 바꿈. 아이콘을 누르면 오른쪽 사진이 그 공간 사진으로 바뀌고, 아래 이름 · 한 줄 · 자세히 보기도 바뀐다.
 * 11-16: pin — 화면에 잠깐(약 반 화면 스크롤 동안)만 고정했다가 넘어감. 공간은 아이콘을 눌러 바꿈(스크롤로 넘기지 않음).
 * 900px 아래(휴대폰)는 고정 없음.
 */
export type SpacePickItem = {
  key: string;
  en: string;
  title: string;
  desc: string;
  img: string;
  href: string;
};

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
/** 공간 이름 → 선 아이콘 (32 × 32) */
export const ICONS: Record<string, ReactNode> = {
  거실: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M6 15v-3a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3" />
      <path d="M4 17a2 2 0 0 1 4 0v3h16v-3a2 2 0 0 1 4 0v6H4z" />
      <path d="M7 23v2M25 23v2" />
    </svg>
  ),
  "방 사이": (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M3 26h26M5 26V7h22v19" />
      <path d="M12 26V11h8v15" />
      <path d="M16 11v15" />
      <path d="M14.5 18.5h-1M18.5 18.5h-1" />
    </svg>
  ),
  드레스룸: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M16 11V9.5a2.5 2.5 0 1 1 2.5 2.5" />
      <path d="M16 12 4.5 21a1.6 1.6 0 0 0 1 2.9h21a1.6 1.6 0 0 0 1-2.9z" />
    </svg>
  ),
  욕실: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M4 16h24v3a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" />
      <path d="M8 16V8a3 3 0 0 1 5.5-1.6" />
      <path d="M12 6.5l3 1.5M9 25l-1 2M23 25l1 2" />
    </svg>
  ),
  현관: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M8 27V5h16v22" />
      <path d="M4 27h24" />
      <circle cx="19.5" cy="16.5" r="1" />
      <path d="M11 9h10" />
    </svg>
  ),
  주방: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M6 14h20v8a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" />
      <path d="M3 16h3M26 16h3M12 14v-1a4 4 0 0 1 8 0v1" />
      <path d="M12 6c0 1.5 1.5 1.5 1.5 3M16 5c0 1.5 1.5 1.5 1.5 3" />
    </svg>
  ),
  // 11-16 엔터프라이즈 파트너 유형
  브랜드: (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M5 12h22l-2 15H7z" />
      <path d="M11 12V9a5 5 0 0 1 10 0v3" />
    </svg>
  ),
  "문 제작 공장": (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M4 27V14l7 4v-4l7 4v-4l7 4V6h3v21z" />
      <path d="M9 22h3M15 22h3M21 22h3" />
    </svg>
  ),
  "건설 / 설계": (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M6 27V9l10-4 10 4v18" />
      <path d="M11 13h2M19 13h2M11 18h2M19 18h2M14 27v-5h4v5" />
    </svg>
  ),
  "하드웨어 구매": (
    <svg viewBox="0 0 32 32" {...S}>
      <path d="M4 9h24" />
      <circle cx="11" cy="16" r="4" />
      <circle cx="21" cy="16" r="4" />
      <path d="M11 9v3M21 9v3M8 25h16" />
    </svg>
  ),
  "OPK 마스터": (
    <svg viewBox="0 0 32 32" {...S}>
      <circle cx="16" cy="11" r="6" />
      <path d="m12 16-2 11 6-3 6 3-2-11" />
      <path d="m13.5 11 2 2 3-3.5" />
    </svg>
  ),
};

export default function RSpacePick({
  head,
  items,
  label = "공간으로 찾아보기",
  pin = false,
}: {
  head: [string, string];
  items: SpacePickItem[];
  label?: string;
  pin?: boolean;
}) {
  const [k, setK] = useState(0);
  // 11-16: 바로 앞 사진 — 새 사진이 그 위로 오른쪽에서 비스듬히 펼쳐지며 덮음 (예전 RSpaces 전환)
  const [prev, setPrev] = useState<number | null>(null);
  const pick = (i: number) => {
    if (i === k) return;
    setPrev(k);
    setK(i);
  };
  const it = items[k];
  const body = (
    <section className="rsp" aria-label={label}>
      <div className="rsp-text">
        <h2 className="rsp-head">
          <span>{head[0]}</span>
          <b>{head[1]}</b>
        </h2>
        <ul className="rsp-icons" role="tablist" aria-label="공간 고르기">
          {items.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                role="tab"
                aria-selected={i === k}
                aria-controls="rsp-panel"
                className={i === k ? "on" : undefined}
                onClick={() => pick(i)}
              >
                <span className="rsp-ico" aria-hidden="true">
                  {ICONS[s.key]}
                </span>
                <span className="rsp-name">{s.key}</span>
              </button>
            </li>
          ))}
        </ul>
        <div key={k} className="rsp-info" id="rsp-panel" role="tabpanel">
          <small>{it.en}</small>
          <h3>{it.title}</h3>
          <p>{it.desc}</p>
          <Btn href={it.href}>자세히 보기</Btn>
        </div>
      </div>
      <div className="rsp-photo">
        {items.map((s, i) => (
          // 미리 다 받아 두고 겹쳐서 바꿈 (누를 때 빈 화면 없이)
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.key}
            src={s.img}
            alt={i === k ? `${s.key} 연출 사진` : ""}
            decoding="async"
            className={i === k ? "on" : i === prev ? "prev" : undefined}
          />
        ))}
        <AiBadge className="rh-staged" />
      </div>
    </section>
  );
  return pin ? (
    <div className="rsp-track">
      {body}
    </div>
  ) : (
    body
  );
}
