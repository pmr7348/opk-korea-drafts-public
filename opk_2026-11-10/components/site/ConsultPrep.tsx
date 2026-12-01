import Link from "next/link";
import { consultTerms } from "@/content/site";
import { SubLink } from "@/components/site/SubBtn";
import { SubSecHead } from "@/components/site/sub";

/**
 * 「상담 전에 알아 두세요」 — 상세 페이지 맺음 띠(SubBand) 바로 위. 가격이 없는 맞춤 문이라
 * 상담에서 무엇을 알게 되는지 · 무엇을 준비하면 되는지 · 왜 가격이 상담에서 나오는지를 먼저 풀어 문의 부담을 줄인다 (11/05 PM).
 * 11/05 고객 관점 검토: 비용 · 연락 시점(consultTerms, 가)을 01 칸에, 재는 자리(벽과 벽 사이 · 바닥~천장)를 그림에,
 * 03 칸 끝은 상담 신청으로 (쇼룸 안내는 문장 안 링크로).
 * 가운데 칸의 재는 법 그림은 DoorPlan 과 같은 결의 2D 선 그림.
 */
function Measure() {
  return (
    <svg className="cp-svg" viewBox="0 0 230 150" aria-hidden="true">
      {/* 벽 · 문 달 곳 */}
      <path className="cp-wall" d="M20 18h180M20 140h180" />
      <rect className="cp-open" x="62" y="18" width="96" height="122" />
      {/* 폭 — 벽과 벽 사이 */}
      <path className="cp-dim" d="M62 82h96M66 78l-4 4 4 4M154 78l4 4-4 4" />
      <text x="110" y="74" textAnchor="middle">폭</text>
      <text className="cp-t3" x="110" y="96" textAnchor="middle">벽과 벽 사이</text>
      {/* 높이 — 바닥에서 천장까지 */}
      <path className="cp-dim" d="M180 18v122M176 22l4-4 4 4M176 136l4 4 4-4" />
      <text x="188" y="78">높이</text>
      <text className="cp-t3" x="188" y="92">바닥~천장</text>
      {/* 사진 — 정면 · 옆 2장 */}
      <g className="cp-cam" transform="translate(22 96)">
        <rect width="26" height="18" rx="3" />
        <circle cx="13" cy="9" r="4.5" />
      </g>
      <text className="cp-t2" x="35" y="130" textAnchor="middle">사진 2장</text>
    </svg>
  );
}

export default function ConsultPrep({ href = "/showroom/consult" }: { href?: string }) {
  return (
    <section className="px-sec cp">
      <SubSecHead title={"상담 전에 알아 두세요"} note={`가입하지 않아도 돼요. 이름과 연락처를 남기면 ${consultTerms.reply} 연락드려요.`} />
      <ol className="cp-cols">
        <li data-rv>
          <p className="cp-k">
            <em>01</em>상담에서 알려 드려요
          </p>
          <ul className="cp-list">
            <li>우리 집 기준 가격</li>
            <li>달 수 있는 크기 / 방식</li>
            <li>설치까지 걸리는 일정</li>
          </ul>
          <dl className="cp-terms">
            <div>
              <dt>비용</dt>
              <dd>{consultTerms.fee}</dd>
            </div>
            <div>
              <dt>실측</dt>
              <dd>{consultTerms.measure}</dd>
            </div>
          </dl>
        </li>
        <li data-rv style={{ ["--d" as string]: ".08s" }}>
          <p className="cp-k">
            <em>02</em>준비하면 빨라져요
          </p>
          <Measure />
          <p className="cp-d">문 달 곳 사진 두 장(정면과 옆)을 찍고, 벽과 벽 사이 폭과 바닥에서 천장까지 높이를 재 두세요. 몰라도 괜찮아요. 실측 때 함께 재요.</p>
        </li>
        <li data-rv style={{ ["--d" as string]: ".16s" }}>
          <p className="cp-k">
            <em>03</em>최종 가격은 실측 뒤에 정해져요
          </p>
          {/* 11-16: 28px 큰 문장 → 본문 첫 문장(굵게) — 세 칸 글씨 크기를 같게 */}
          <p className="cp-d">
            <b>OPK 문은 모두 맞춤이에요.</b> 위에 적은 가격은 기본 구성 기준이에요. 크기와 유리, 프레임, 설치 조건에 따라 달라져요. 실측하고 나면 견적서로 알려 드려요. 실물을 보고 정하고 싶다면 오픈 뒤{" "}
            <Link href="/showroom" className="cp-inline">
              파주 쇼룸
            </Link>
            에서 직접 열어 보세요.
          </p>
          <p className="cp-end">
            <SubLink href={href}>상담 신청</SubLink>
          </p>
        </li>
      </ol>
    </section>
  );
}
