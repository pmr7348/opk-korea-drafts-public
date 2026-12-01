import Link from "next/link";
import { showroom } from "@/content/gk/site";
import { thumb } from "@/components/gk/site/thumb";
import { SubLink } from "@/components/gk/site/SubBtn";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 쇼룸 페이지 구간 (11/05 PM 소비자 관점 재구성) — 사이트 결: 굵은 위 선 · 얇은 줄 · 초록 강조.
 * VisitScenes(쇼룸에 오면 4장면) · VisitFlow(신청부터 설치까지 + 누가 · 언제) · Directions(약도 · 교통 · 주차) · HomeVisit(집에서 실측)
 */

/** 쇼룸에 오면 — 도착 → 직접 열어 보기 → 샘플 고르기 → 우리 집에 맞추기 */
export function VisitScenes() {
  return (
    <ol className="sr-vs sr-zz">
      {showroom.visit.map((v, i) => (
        <li key={v.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(v.photo)} alt="" loading="lazy" decoding="async" />
            <AiBadge className="sbx-image-note" />
          </figure>
          <p className="sr-vs-k">
            <em>{String(i + 1).padStart(2, "0")}</em>
          </p>
          <h3>{v.title}</h3>
          <p className="sr-vs-d">{v.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/** 신청부터 설치까지 — 단계마다 누가 · 언제 */
export function VisitFlow() {
  return (
    <ol className="sr-vf">
      {showroom.flow.map((s, i) => (
        <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <p className="sr-vf-n">{String(i + 1).padStart(2, "0")}</p>
          <h3>{s.title}</h3>
          <p className="sr-vf-d">{s.desc}</p>
          {/* 11-11: 알약 두 개 대신 「누가 · 언제」 두 줄 — 읽기 쉽게 */}
          <dl className="sr-vf-who">
            <div>
              <dt>누가</dt>
              <dd>{s.who}</dd>
            </div>
            <div>
              <dt>언제</dt>
              <dd>{s.when}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** 오시는 길 — 왼쪽 약도 카드(지도 링크) · 오른쪽 주소 · 운영 · 교통 · 주차 */
export function Directions() {
  const t = showroom.terms;
  const rows: [string, React.ReactNode][] = [
    ["지금", "오픈 준비 중이라 아직 방문할 수 없어요. 오픈 일정은 신청한 분께 먼저 알려 드려요."], // 11-19 A (가) PH-051
    ["주소", <>{showroom.address} {/* (가) PH-005 필수 확정 */}</>],
    ["운영", showroom.hours],
    ["대중교통", t.transit],
    ["자가용", t.car],
    ["주차", t.parking],
  ];
  return (
    <div className="sr-dr">
      {/* 11-10: 약도 그림 대신 실제 지도(구글 지도 임베드, 흑백으로 사이트 톤에 맞춤) — 버튼은 네이버 지도 */}
      <div className="sr-dr-map sr-dr-real" data-rv>
        <iframe
          title={`${showroom.name} 지도`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(showroom.address)}&z=15&hl=ko&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <span className="sr-dr-name">{showroom.name}</span>
        <a className="sr-dr-go" href={showroom.map} target="_blank" rel="noreferrer">
          지도 보기 <i aria-hidden="true">↗</i>
        </a>
      </div>
      <dl className="sr-dr-rows" data-rv style={{ ["--d" as string]: ".08s" }}>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        {/* 11-17: 길찾기 앱 바로 열기 */}
        <div className="sr-dr-apps">
          <a href={showroom.map} target="_blank" rel="noreferrer">
            <i className="nv" aria-hidden="true">N</i>네이버 지도
          </a>
          <a href={`https://map.kakao.com/?q=${encodeURIComponent(showroom.address)}`} target="_blank" rel="noreferrer">
            <i className="kk" aria-hidden="true">K</i>카카오맵
          </a>
        </div>
        <p className="sr-dr-note">교통과 주차 안내는 방문 날짜가 정해지면 문자로 다시 보내 드려요.</p>
      </dl>
    </div>
  );
}

/** 쇼룸이 멀거나 오픈 전이라면 — 집에서 실측 상담 */
export function HomeVisit() {
  return (
    <div className="sr-hv" data-rv>
      <div>
        <p className="sr-hv-k">쇼룸이 멀거나, 오픈 전이라면</p>
        <h3>집에서 실측 상담도 할 수 있어요</h3>
        <p className="sr-hv-d">OPK 마스터가 집에 찾아가 문 달 곳을 재고, 샘플을 보여 드리며 상담해요. 신청서에서 [집 방문 실측]을 고르면 돼요.</p>
      </div>
      <div className="sr-hv-acts">
        <Link href={`/showroom/consult?purpose=${encodeURIComponent("집 방문 실측")}`} className="sr-hv-cta">
          실측 상담 신청
        </Link>
        <SubLink href="/brand/care">OPK 마스터 알아보기</SubLink>
      </div>
    </div>
  );
}
