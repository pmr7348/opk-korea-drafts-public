import Link from "next/link";
import type { ReactNode } from "react";
import Btn from "./Btn";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 쇼룸 (일광 THE S 「OPEN CITY」 띠 + 「WHERE TO FIND US?」 참고)
 * ① 거친 종이 결 회색 띠 — 왼쪽 한 줄 · 가운데 큰 영문 두 줄 · 오른쪽 한 줄, 아래 가운데가 물방울처럼 뾰족하게 내려온다.
 * 흰 띠는 앞 구간(공간으로 찾아보기, 화면에 고정된 채)을 아래에서 덮으며 올라온다.
 * ② 어두운 사진 위 흰 상자 — 쇼룸 이름 · 주소 · 상태 · 운영, 지도 보기와 방문 신청.
 */
export default function RShowroom({
  left,
  right,
  big,
  img,
  info,
  label = "SHOWROOM",
  card,
}: {
  left: [string, string];
  right: [string, string];
  big: [string, string];
  img: string;
  info?: { name: string; address: string; status?: string; hours: string; map: string; terms?: { duration?: string; transit?: string; car?: string; parking?: string } };
  /** 11-10: 엔터프라이즈처럼 띠 위 작은 영문 · 아래 흰 상자 내용을 바꿀 때 */
  label?: string;
  card?: { title: string; rows: { k: string; v: ReactNode }[]; acts: ReactNode };
}) {
  return (
    <section className="rw" aria-label={card ? card.title : "쇼룸"}>
      <div className="rw-band" data-rv>
        {/* 위 가장자리 — 앞 구간(공간 사진)이 물방울처럼 뾰족하게 내려와 보이도록 가운데를 파낸 흰 면 (센트레빌 아스테리움 거제 참고) */}
        <svg className="rw-notch" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C50 0 92 18 100 80C108 18 150 0 200 0V80H0Z" />
        </svg>
        <p className="rw-label">{label}</p>
        <div className="rw-l">
          <h2>{left[0]}</h2>
          <p>{left[1]}</p>
        </div>
        <p className="rw-big" aria-hidden="true">
          {big[0] === "OPK" ? (
            <span className="rw-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-dark.png" alt="OPK" />
            </span>
          ) : (
            <span>{big[0]}</span>
          )}
          <span>{big[1]}</span>
        </p>
        <div className="rw-r">
          <p className="rw-r-h">{right[0]}</p>
          <p>{right[1]}</p>
        </div>
        <svg className="rw-drop" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H200V0C150 0 108 18 100 80C92 18 50 0 0 0Z" />
        </svg>
      </div>
      <div className="rw-find">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" />
        {card ? (
          <div className="rw-card" data-rv>
            <h3>{card.title}</h3>
            {/* 11-16: 다른 페이지 카드도 「오시는 길」과 같은 짜임(왼쪽 제목 · 버튼, 오른쪽 정보 줄) */}
            <dl className="rw-info">
              {card.rows.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
            <div className="rw-acts">{card.acts}</div>
          </div>
        ) : info ? (
          <div className="rw-card" data-rv>
            <h3>{info.name}</h3>
            {/* 11-19 홈 디테일 검수 #24: 상태 값을 이어 붙이지 않음 (값이 바뀌면 문장이 깨짐) — 오픈 전일 때만 안내 문장 */}
            {info.status && <p className="rw-status">{info.status === "오픈 준비 중" ? "지금은 오픈을 준비하고 있어요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요." : info.status}</p>}
            {/* 11-16: 「상태」 빼고 방문에 필요한 정보로 — 주소 · 운영 · 대중교통 · 자가용 · 주차 (2 × 2) */}
            <dl className="rw-info">
              <div>
                <dt>주소</dt>
                <dd>
                  {info.address}
                </dd>
              </div>
              <div>
                <dt>운영</dt>
                <dd>
                  예약제
                  {info.terms?.duration && <small>상담 {info.terms.duration}</small>}
                </dd>
              </div>
              {info.terms?.transit && (
                <div>
                  <dt>대중교통</dt>
                  <dd>{info.terms.transit}</dd>
                </div>
              )}
              {info.terms?.car && (
                <div>
                  <dt>자가용 / 주차</dt>
                  <dd>
                    {info.terms.car}
                    {info.terms.parking && <small>{info.terms.parking}</small>}
                  </dd>
                </div>
              )}
            </dl>
            <div className="rw-acts">
              <Btn href="/showroom/consult" look="fill">상담 신청</Btn>
              <Btn href={info.map} external>지도 보기</Btn>
              <Link href="/showroom" className="rw-link">
                쇼룸 안내
              </Link>
            </div>
          </div>
        ) : null}
        {!card && <AiBadge className="rh-staged" />}
      </div>
    </section>
  );
}
