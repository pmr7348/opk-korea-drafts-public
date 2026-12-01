import Link from "next/link";
import { showroom } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { SubLink } from "@/components/site/SubBtn";
import Sketchy from "@/components/site/Sketchy";

/**
 * 쇼룸 페이지 구간 (11/05 PM 소비자 관점 재구성) — 사이트 결: 굵은 위 선 · 얇은 줄 · 초록 강조.
 * VisitScenes(쇼룸에 오면 4장면) · VisitFlow(신청부터 설치까지 + 누가 · 언제) · Directions(약도 · 교통 · 주차) · HomeVisit(집에서 실측)
 */

/** 쇼룸에 오면 — 도착 → 직접 열어 보기 → 샘플 고르기 → 우리 집에 맞추기 */
export function VisitScenes() {
  return (
    <ol className="sr-vs">
      {showroom.visit.map((v, i) => (
        <li key={v.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(v.photo)} alt="" loading="lazy" decoding="async" />
            <span className="sm-note">연출 이미지</span>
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
          <p className="sr-vf-tags">
            <span>{s.who}</span>
            <span>{s.when}</span>
          </p>
          <p className="sr-vf-d">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/** 오시는 길 — 왼쪽 약도 카드(지도 링크) · 오른쪽 주소 · 운영 · 교통 · 주차 */
export function Directions() {
  const t = showroom.terms;
  const rows: [string, React.ReactNode][] = [
    ["주소", <>{showroom.address} <span className="tag-ga">확인 중</span></>],
    ["운영", showroom.hours],
    ["대중교통", t.transit],
    ["자가용", t.car],
    ["주차", t.parking],
  ];
  return (
    <div className="sr-dr">
      <a className="sr-dr-map" href={showroom.map} target="_blank" rel="noreferrer" data-rv>
        {/* 약도 — 실제 축척 지도 아님. 누르면 네이버 지도 */}
        <svg viewBox="0 0 400 260" aria-hidden="true">
          <Sketchy id="dr" wobble={1.4}>
          <path className="sr-dr-road big" d="M-10 196C80 180 150 120 250 112S360 70 410 40" />
          <path className="sr-dr-road" d="M60 -10L120 270M300 -10L250 270M-10 80H410" />
          <path className="sr-dr-river" d="M-10 238C90 226 170 250 260 232S380 214 410 222" />
          <circle className="sr-dr-pulse" cx={232} cy={114} r={18} />
          <path className="sr-dr-pin" d="M232 70c-11 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-9-20-20-20z" />
          <circle cx={232} cy={90} r={6.5} fill="#fff" />
          </Sketchy>
        </svg>
        <span className="sr-dr-name">{showroom.name}</span>
        <span className="sr-dr-go">
          네이버 지도에서 보기 <i aria-hidden="true">↗</i>
        </span>
      </a>
      <dl className="sr-dr-rows" data-rv style={{ ["--d" as string]: ".08s" }}>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <p className="sr-dr-note">주소 · 교통 · 주차는 오픈 전 확인 중이에요. 예약을 확정할 때 다시 안내해 드려요.</p>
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
        <p className="sr-hv-d">OPK 마스터가 집에 찾아가 문 달 곳을 재고, 샘플을 보여 드리며 상담해요. 신청서에서 「집에서 실측 상담」을 고르면 돼요.</p>
      </div>
      <div className="sr-hv-acts">
        <Link href="/showroom/consult" className="sr-hv-cta">
          집에서 실측 상담 신청
        </Link>
        <SubLink href="/brand/care">OPK 마스터 알아보기</SubLink>
      </div>
    </div>
  );
}
