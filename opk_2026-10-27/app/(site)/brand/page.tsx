import type { Metadata } from "next";
import { smoothIntro, systemParts } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubPager, SubPhoto, SubSecHead, SubSplit } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { CaptionGrid, SmoothList, SystemDiagram } from "@/components/site/BrandSections";

export const metadata: Metadata = { title: "OPK 이야기 | OPK" };

/**
 * 브랜드 › OPK 이야기 (11/05 PM 소비자 관점 재구성) — 「처음 듣는 회사인데 믿어도 될까?」에 답하는 순서:
 * 머리(한 번 달면 신경 쓸 일이 없는 이유 세 가지) → 넓은 사진 → 이야기 → 설명 달린 사진 → 왜 이렇게 부드럽지(펼친 카드 + 체감 그림)
 * → 문 한 짝은 네 가지로(분해 그림) → 다음 쪽 · 띠. 회사 계획(vision)은 회사 페이지에만.
 * 예전 3D 스크롤 버전: _assets/legacy-pages/v2/brand_page.tsx.txt
 */
export default function BrandPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "OPK 이야기", href: "/brand" }]}
        tabs={BRAND_TABS}
        current="/brand"
        en="OPK Story"
        title={<>한 번 달면,<br />더는 신경 쓰지 않는 문</>}
        desc="하이엔드 중문을, 우리 집에. 1996년부터 문을 움직이는 부품을 만들어 온 OPK가 한국에서 문 브랜드가 되려 합니다."
        meta={[
          { k: "부드럽게", v: "끝에서 천천히 멈추는 문" },
          { k: "직접 만든", v: "부품부터 1996년부터" },
          { k: "끝까지", v: "설치한 기사 · QR · 장기 A/S" },
        ]}
      />
      <SubPhoto word="OPK Story" src="/media/home/space.jpg" alt="OPK 시스템이 달린 거실" />

      <SubSplit title={<>보이지 않는 곳까지 만든 사람이,<br />문을 만듭니다</>}>
        <p>OPK는 문을 움직이는 부품을 만들어 온 회사입니다. 여러 문 회사가 OPK 부품으로 문을 만듭니다.</p>
        <p>한국에서 OPK는 소비자가 알아보는 문 브랜드가 되려 합니다. 그 약속을 지키려고 레일부터 손잡이까지 하나의 「OPK 시스템」으로 만듭니다.</p>
      </SubSplit>

      <section className="sm-sec">
        <CaptionGrid
          items={[
            { src: "/media/generated/history-origin.webp", title: "부품에서 시작했어요", desc: "문을 움직이는 바퀴 · 레일부터 직접 만들었어요." },
            { src: "/media/factory/f-2.jpg", title: "금형부터 직접", desc: "부품 틀까지 직접 만들어 품질을 한곳에서 챙겨요.", real: true },
            { src: "/media/doors/hidden-hanger-2.jpg", title: "장치는 보이지 않게", desc: "움직이는 장치는 숨기고, 보이는 건 문만 남겨요." },
            { src: "/media/generated/gallery-wide.webp", title: "그래서 문은 조용히", desc: "매일 여닫아도 끝에서 천천히, 조용히 멈춰요." },
          ]}
        />
      </section>

      <section id="smooth" className="sm-sec sbx-anchor">
        <SubSecHead title="왜 이렇게 부드럽지?" note={smoothIntro} link={{ href: "/doors", label: "문 방식 보기" }} />
        <SmoothList />
      </section>

      <section className="sm-sec">
        <SubSecHead title="문 한 짝은 네 가지로" note="OPK는 이 넷을 처음부터 하나의 시스템으로 설계합니다. 그래서 따로 산 부품을 맞춘 문과 움직임이 다릅니다." />
        <SystemDiagram parts={systemParts.map((p) => p.b2c)} />
      </section>

      <SubPager next={{ href: "/brand/company", label: "회사" }} />
      <SubBand title="이야기보다, 한 번 열어 보는 게 빠릅니다" desc="파주 직영 쇼룸에서 OPK 시스템을 직접 밀어 보세요. 끝에서 천천히 멈춥니다." img="/media/doors/perfect-sliding-2.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
