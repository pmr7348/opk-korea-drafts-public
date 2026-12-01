import Link from "next/link";
import { consultTerms } from "@/content/gk/site";
import { SubLink } from "@/components/gk/site/SubBtn";
import { SubSecHead } from "@/components/gk/site/sub";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/**
 * 「상담 전에 알아 두세요」 — 상세 페이지 맺음 띠(SubBand) 바로 위. 가격이 없는 맞춤 문이라
 * 상담에서 무엇을 알게 되는지 · 무엇을 준비하면 되는지 · 왜 가격이 상담에서 나오는지를 먼저 풀어 문의 부담을 줄인다 (11/05 PM).
 * 11/05 고객 관점 검토: 비용 · 연락 시점(consultTerms, 가)을 01 칸에, 재는 자리(벽과 벽 사이 · 바닥~천장)를 그림에,
 * 03 칸 끝은 상담 신청으로 (쇼룸 안내는 문장 안 링크로).
 * 11-16: 2D 재는 법 그림 → 칸마다 실사 + 아이콘 줄 (소비자 관점 · 한눈에)
 */
/** 11-16: 칸마다 실사 + 아이콘 (Codex 생성 · _assets/sources/image-codex/consult) */
const Ico = ({ d }: { d: React.ReactNode }) => (
  <svg className="cp-ico" viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);
const I_PRICE = <><path d="M3.5 12.5 12 4h7.5v7.5L11 20z" /><circle cx="15.5" cy="8" r="1.5" className="g" /></>;
const I_SIZE = <><path d="M3 8h18v8H3z" /><path d="M7 8v3M11 8v4M15 8v3M19 8v4" className="g" /></>;
const I_DATE = <><path d="M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4" /><path d="m9 15 2 2 4-4" className="g" /></>;
const I_CAM = <><path d="M3.5 8h4l1.5-2.5h6L16.5 8h4v11h-17z" /><circle cx="12" cy="13" r="3.2" className="g" /></>;
const I_W = <><path d="M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3" className="g" /><path d="M3 5v14M21 5v14" /></>;
const I_H = <><path d="M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3" className="g" /><path d="M5 3h14M5 21h14" /></>;
/* 11-19: 03 칸도 01 · 02 와 같은 아이콘 목록으로 (가격이 달라지는 세 가지) */
const I_GLASS = <><path d="M5 3h14v18H5z" /><path d="M9 7l-2 2M14 7l-5 5M17 10l-6 6" className="g" /></>;
const I_TOOL = <><path d="M14.5 4.5a4 4 0 0 0-5 5L4 15l5 5 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" /><circle cx="7.5" cy="16.5" r="1" className="g" /></>;

export default function ConsultPrep({ href = "/showroom/consult" }: { href?: string }) {
  return (
    <section className="px-sec cp cp-v2">
      <SubSecHead title={"상담 전에 알아 두세요"} note={`가입하지 않아도 돼요. 이름과 연락처를 남기면 ${consultTerms.reply} 연락드려요.`} />
      <ol className="cp-cols">
        <li data-rv>
          <figure className="cp-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/consult/prep-consult.webp" alt="프레임과 유리 샘플, 도면을 놓고 상담하는 테이블" loading="lazy" />
            <Badge as="figcaption">상담 무료</Badge>
          </figure>
          <p className="cp-k">
            <em>01</em>상담에서 알려 드려요
          </p>
          <ul className="cp-icons">
            <li><Ico d={I_PRICE} /><b>우리 집 기준 가격</b></li>
            <li><Ico d={I_SIZE} /><b>달 수 있는 크기 / 방식</b></li>
            <li><Ico d={I_DATE} /><b>설치까지 걸리는 일정</b></li>
          </ul>
          {/* 04 #26 (가) PH-010 · PH-011: 비용과 취소 조건을 함께 */}
          <p className="cp-note">상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. {consultTerms.measureCancel}.</p>
        </li>
        <li data-rv style={{ ["--d" as string]: ".08s" }}>
          <figure className="cp-ph cp-ph-measure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/consult/prep-measure.webp" alt="줄자로 문 달 곳의 폭을 재는 모습" loading="lazy" />
            <span className="cp-dim-w" aria-hidden="true"><i /><b>폭</b></span>
            <span className="cp-dim-h" aria-hidden="true"><i /><b>높이</b></span>
          </figure>
          <p className="cp-k">
            <em>02</em>준비하면 빨라져요
          </p>
          <ul className="cp-icons cp-check">
            <li><Ico d={I_CAM} /><b>사진 2장</b><span>문 달 곳을 정면과 옆에서</span></li>
            <li><Ico d={I_W} /><b>폭</b><span>벽과 벽 사이</span></li>
            <li><Ico d={I_H} /><b>높이</b><span>바닥~천장</span></li>
          </ul>
          <p className="cp-note">몰라도 괜찮아요. 실측 때 함께 재요.</p>
        </li>
        <li data-rv style={{ ["--d" as string]: ".16s" }}>
          <figure className="cp-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/consult/showroom.webp" alt="여러 문을 직접 열어 볼 수 있는 쇼룸" loading="lazy" />
            <Badge as="figcaption">OPK 파주 쇼룸 / 오픈 준비 중</Badge>
          </figure>
          <p className="cp-k">
            <em>03</em>최종 가격은 실측 뒤에 정해져요
          </p>
          {/* 11-19: 큰 문장 + 단락 → 01 · 02 와 같은 아이콘 목록 (세 칸 같은 구조) */}
          <ul className="cp-icons cp-check">
            <li><Ico d={I_SIZE} /><b>크기</b><span>폭 × 높이</span></li>
            <li><Ico d={I_GLASS} /><b>유리 / 간살</b><span>종류</span></li>
            <li><Ico d={I_TOOL} /><b>설치 조건</b><span>철거 / 공사</span></li>
          </ul>
          <p className="cp-note">
            실측하고 나면 견적서로 알려 드려요. 실물은{" "}
            <Link href="/showroom" className="cp-inline">
              파주 쇼룸
            </Link>
            이 열리면 볼 수 있어요.
          </p>
          <p className="cp-end">
            <SubLink href={href}>상담 신청</SubLink>
          </p>
        </li>
      </ol>
    </section>
  );
}
