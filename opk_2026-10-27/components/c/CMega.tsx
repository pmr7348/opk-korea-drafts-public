"use client";

import Link from "next/link";
import { useState } from "react";
import { cardImage, liveMethods, nav, showroom, wideImage } from "@/content/site";
import DoorSketch from "@/components/site/DoorSketch";
import { thumb } from "@/components/site/thumb";

/**
 * PC 상단 메가 메뉴 패널 (11/06 PM — 10-29 v2 레퍼런스 구조를 이 사이트 결로) — CHeader 가 띄운다.
 * 도어 = 문 방식 사진 카드 줄 + 연필 스케치 꼬리표(올리면 스케치 속 문이 그 방식대로 열림, .door-sketch-card 재사용)
 * 브랜드 · 쇼룸 = 왼쪽 큰 목록(연필 선으로 나눔), 올린 항목에 따라 오른쪽 사진이 바뀜.
 */
export type MegaKey = "/doors" | "/brand" | "/showroom";
export const MEGA_KEYS: MegaKey[] = ["/doors", "/brand", "/showroom"];

const kids = (href: string) => nav.find((n) => n.href === href)?.children ?? [];

/** 브랜드 · 쇼룸 목록 옆 사진 — 하위 메뉴 뜻과 맞는 컷. 회사는 본사 공장 실사, 나머지는 AI 연출 */
const SIDE: Record<string, string> = {
  "/brand": "/media/generated/history-origin.webp", // 롤러 · 레일 부품 — 부품 회사로 시작한 이야기
  "/brand/company": "/media/factory-2.jpg", // 본사 공장 금형 작업 (실사)
  "/brand/care": "/media/generated/care-install.webp", // 설치 기사가 문틀 QR을 확인
  "/showroom": "/media/generated/history-showroom.webp", // 문 전시와 상담 테이블이 있는 쇼룸
  "/showroom/consult": "/media/generated/showroom-consult.webp", // 유리 · 프레임 샘플과 도면으로 상담
};
/** 실사(연출 아님) 사진 — 「연출 이미지」 꼬리표를 달지 않음 */
const REAL = new Set(["/media/factory-2.jpg"]);

function ListPanel({ items, foot, close }: { items: { label: string; href: string; desc?: string }[]; foot?: React.ReactNode; close: () => void }) {
  const [on, setOn] = useState(items[0]?.href);
  const src = (href?: string) => SIDE[href ?? ""] ?? cardImage["perfect-sliding"];
  return (
    <div className="cmg-list">
      <div className="cmg-list-l">
        <ul>
          {items.map((c, i) => (
            <li key={c.href + c.label} style={{ ["--i" as string]: i }}>
              <Link href={c.href} onClick={close} onMouseEnter={() => setOn(c.href)} onFocus={() => setOn(c.href)} className={on === c.href ? "on" : undefined}>
                <span className="t">{c.label}</span>
                {c.desc && <small>{c.desc}</small>}
                <i aria-hidden="true">→</i>
              </Link>
            </li>
          ))}
        </ul>
        {foot}
      </div>
      <figure className="cmg-ph">
        {items.map((c) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={c.href + c.label} src={thumb(src(c.href))} alt="" className={`${on === c.href ? "on" : ""}${REAL.has(src(c.href)) ? " real" : ""}`} decoding="async" />
        ))}
        {!REAL.has(src(on)) && <figcaption>연출 이미지</figcaption>}
      </figure>
    </div>
  );
}

export default function CMega({ k, close }: { k: MegaKey; close: () => void }) {
  if (k === "/doors")
    return (
      <div className="cmg-doors">
        <ul className="cmg-cards">
          {liveMethods.map((m, i) => (
            <li key={m.slug} style={{ ["--i" as string]: i }}>
              <Link href={`/doors/${m.slug}`} className="cmg-card" onClick={close}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(wideImage[m.slug] ?? cardImage[m.slug])} alt="" decoding="async" />
                  <span className="cmg-sketch door-sketch-card">
                    <DoorSketch method={m.slug} />
                  </span>
                </figure>
                <b>{m.name}</b>
                <small>{m.alias}</small>
              </Link>
            </li>
          ))}
        </ul>
        <div className="cmg-foot">
          <Link href="/doors" onClick={close}>
            문 방식 전체 <span aria-hidden="true">→</span>
          </Link>
          <Link href="/doors#finder" onClick={close}>
            방식 이름이 낯설다면 <span aria-hidden="true">→</span>
          </Link>
          <Link href="/showroom" onClick={close}>
            쇼룸에서 직접 열어 보기 <span aria-hidden="true">→</span>
          </Link>
          <em>연출 이미지 · 스케치에 올리면 문이 열려요</em>
        </div>
      </div>
    );
  if (k === "/brand") return <ListPanel items={kids("/brand")} close={close} />;
  return (
    <ListPanel
      items={kids("/showroom")}
      close={close}
      foot={
        <p className="cmg-info">
          {showroom.name} · {showroom.status} · 예약제
          <br />
          {showroom.address} (확인 중)
        </p>
      }
    />
  );
}
