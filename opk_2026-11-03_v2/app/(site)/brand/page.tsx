import type { Metadata } from "next";
import { brandFacts, smoothStory, systemParts, vision } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { thumb } from "@/components/site/thumb";

export const metadata: Metadata = { title: "OPK 이야기 | OPK" };

/**
 * 브랜드 › OPK 이야기 (+ 왜 이렇게 부드럽지?) — 새 디자인.
 * 예전 3D 스크롤 버전: git 기록 (BrandWorld · MovingSystem 컴포넌트는 그대로 남아 있음)
 */
export default function BrandPage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "OPK 이야기", href: "/brand" }]}
        tabs={BRAND_TABS}
        current="/brand"
        en="OPK Story"
        title={<>한 번 달면,<br />더는 신경 쓰지 않는 문</>}
        desc="하이엔드 문을, 우리 집에. 1996년부터 문을 움직이는 부품을 만들어 온 OPK가 한국에서 문 브랜드가 되려 합니다."
        meta={[{ k: "설립", v: "1996" }, { k: "본사", v: "제조사" }, { k: "한국", v: "OPK 코리아" }]}
      />
      <SubPhoto word="OPK Story" src="/media/home/space.jpg" alt="OPK 시스템이 달린 거실" />

      <SubSplit title={<>보이지 않는 곳까지 만든 사람이,<br />문을 만듭니다</>}>
        <p>중국에서 OPK는 문을 움직이는 하드웨어로 알려진 회사입니다. 수많은 문 회사가 OPK 부품으로 문을 만들어 왔습니다.</p>
        <p>한국에서 OPK는 소비자가 알아보는 문 브랜드가 되려 합니다. 그 약속을 지키려고 레일부터 손잡이까지 하나의 「OPK 시스템」으로 만듭니다.</p>
        <SubBox title="OPK 한 줄 소개" rows={brandFacts.map((f) => ({ k: `${f.value} · ${f.label}`, v: f.note }))} />
      </SubSplit>

      <div className="sbx-grid4">
        {["/media/generated/design-studio.webp", "/media/generated/precision-detail.webp", "/media/doors/hidden-hanger-2.jpg", "/media/generated/gallery-wide.webp"].map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={thumb(s)} alt="" loading="lazy" decoding="async" />
        ))}
      </div>

      <section id="smooth" className="sbx-anchor">
        <SubSplit title={<>왜 이렇게<br />부드럽지?</>} img="/media/generated/precision-detail.webp">
          <p>밀면 미끄러지고, 끝에서는 천천히 멈춥니다. 그 부드러움은 눈에 보이지 않는 레일 · 롤러 · 댐퍼에서 만들어집니다.</p>
          {smoothStory.map((s, i) => (
            <SubBox key={s.q} title={`${String(i + 1).padStart(2, "0")}  ${s.q}`}>
              {s.a}
            </SubBox>
          ))}
        </SubSplit>
      </section>

      <SubStats
        title="문 한 짝은 네 가지로"
        note="OPK는 이 넷을 처음부터 하나의 시스템으로 설계합니다"
        link={{ href: "/doors", label: "문 방식 보기" }}
        items={systemParts.map((p, i) => ({ label: p.name, value: String(i + 1).padStart(2, "0"), sub: p.desc }))}
      />

      <SubSplit title="한국에서 OPK가 가려는 길">
        <SubBox title="계획" rows={vision.map((v) => ({ k: v.when, v: <><b>{v.title}</b> — {v.desc}</> }))}>
          아래 일정은 계획 예시이며 확정되지 않았습니다.
        </SubBox>
      </SubSplit>

      <SubPager next={{ href: "/brand/company", label: "회사" }} />
      <SubBand title="이야기보다, 한 번 열어 보는 게 빠릅니다" desc="파주 직영 쇼룸에서 OPK 시스템을 직접 밀어 보세요. 끝에서 천천히 멈춥니다." img="/media/doors/perfect-sliding-2.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
