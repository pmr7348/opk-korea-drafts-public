"use client";

import Link from "next/link";
import { useState } from "react";
import { cardImage, liveMethods, nav, showroom } from "@/content/site";
import DoorPlan from "@/components/site/DoorPlan";
import { thumb } from "@/components/site/thumb";

/**
 * PC 상단 메가 메뉴 패널 (11/05 PM 레퍼런스, 사이즈는 작게 · 흰 패널) — MoHeader 가 띄운다.
 * 도어 = 문 방식 8개 사진 카드 + 평면도 배지(올리면 천천히 열림) · 브랜드 / 쇼룸 = 왼쪽 큰 목록, 올린 항목에 따라 오른쪽 사진이 바뀜.
 */
export type MegaKey = "doors" | "brand" | "showroom";

const kids = (href: string) => nav.find((n) => n.href === href)?.children ?? [];

/**
 * 브랜드 · 쇼룸 목록 옆 사진 — 하위 메뉴 뜻과 맞는 사진 (11/05 PM). 회사는 본사 공장 실사, 나머지는 AI 연출
 * 끝까지 책임 · 상담 신청은 Codex 로 새로 만든 컷 (원본: _assets/sources/2-image-3d-gpt/gnb-menu)
 */
const SIDE: Record<string, string> = {
  "/brand": "/media/generated/history-origin.webp", // 롤러 · 레일 부품 — 부품 회사로 시작한 이야기
  "/brand/company": "/media/factory-2.jpg", // 본사 공장 금형 작업 (실사)
  "/brand/care": "/media/generated/care-install.webp", // 설치 기사가 문틀 QR을 확인 — OPK 마스터 · QR로 끝까지 (Codex 생성 11/05)
  "/showroom": "/media/generated/history-showroom.webp", // 문 전시와 상담 테이블이 있는 쇼룸 공간
  "/showroom/consult": "/media/generated/showroom-consult.webp", // 유리 · 프레임 샘플과 도면으로 상담하는 장면 (Codex 생성 11/05)
};
/** 실사(연출 아님) 사진 — 「연출 이미지」 꼬리표를 달지 않음 */
const REAL = new Set(["/media/factory-2.jpg"]);

function ListPanel({ items, foot, close }: { items: { label: string; href: string; desc?: string }[]; foot?: React.ReactNode; close: () => void }) {
  const [on, setOn] = useState(items[0]?.href);
  return (
    <div className="mm-list">
      <ul>
        {items.map((c, i) => (
          <li key={c.href + c.label} style={{ ["--i" as string]: i }}>
            <Link href={c.href} onClick={close} onMouseEnter={() => setOn(c.href)} onFocus={() => setOn(c.href)} className={on === c.href ? "on" : undefined}>
              <span>{c.label}</span>
              {c.desc && <small>{c.desc}</small>}
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        ))}
        {foot && <li className="mm-foot">{foot}</li>}
      </ul>
      <figure className="mm-ph">
        {items.map((c) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={c.href + c.label} src={thumb(SIDE[c.href] ?? cardImage["perfect-sliding"])} alt="" className={`${on === c.href ? "on" : ""}${REAL.has(SIDE[c.href] ?? "") ? " real" : ""}`} decoding="async" />
        ))}
        {!REAL.has(SIDE[on ?? ""] ?? "") && <figcaption>연출 이미지</figcaption>}
      </figure>
    </div>
  );
}

export default function MoMega({ k, close }: { k: MegaKey; close: () => void }) {
  if (k === "doors")
    return (
      <div className="mm-doors">
        <ul className="mm-cards">
          {liveMethods.map((m, i) => (
            <li key={m.slug} style={{ ["--i" as string]: i }}>
              <Link href={`/doors/${m.slug}`} className="mm-card" onClick={close}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(cardImage[m.slug])} alt="" decoding="async" />
                  <DoorPlan method={m.slug} />
                </figure>
                <b>{m.name}</b>
                <small>{m.alias}</small>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mm-links">
          <Link href="/doors" onClick={close}>
            문 방식 전체 <span aria-hidden="true">→</span>
          </Link>
          <Link href="/doors#finder" onClick={close}>
            방식 이름이 낯설다면 <span aria-hidden="true">→</span>
          </Link>
          <em>연출 이미지 · 평면도에 올리면 문이 열려요</em>
        </p>
      </div>
    );
  if (k === "brand") return <ListPanel items={kids("/brand")} close={close} />;
  return (
    <ListPanel
      items={kids("/showroom")}
      close={close}
      foot={
        <p className="mm-info">
          {showroom.name} · {showroom.status} · 예약제
          <br />
          {showroom.address} (확인 중)
        </p>
      }
    />
  );
}
