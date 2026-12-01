import type { Metadata } from "next";
import { enterpriseNav, resources } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand } from "@/components/site/sub";
import ResourceList from "@/components/site/ResourceList";
import { EntPhoto, ImagePolicy } from "@/components/site/EntSections";

export const metadata: Metadata = { title: "자료실 | OPK 엔터프라이즈" };

/** 자료실 (11/05 PM 2차) — 머리 → 사진 + 분류별 개수 카드 → 분류 탭 · 방식 칩 · 썸네일 카드 → 이미지 원본 원칙 → 띠 */
export default function ResourcesPage() {
  const formats = Array.from(new Set(resources.flatMap((r) => r.format.split(" · "))));
  const n = (c: string) => resources.filter((r) => r.cat === c).length;
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "자료실", href: "/enterprise/resources" }]}
        tabs={enterpriseNav}
        current="/enterprise/resources"
        en="Library"
        title={<>같은 자료로,<br />같은 품질로</>}
        desc="카탈로그 · 규격표 · 도면 · 설치 영상 · 교육 자료를 로그인 없이 받을 수 있습니다. 방식으로 걸러 필요한 자료를 찾으세요. 준비 중인 자료는 문의를 남기면 먼저 보내 드립니다."
        meta={[{ k: "자료", v: `${resources.length}종` }, { k: "형식", v: formats.join(" · ") }, { k: "로그인", v: "필요 없음" }]}
      />
      <EntPhoto
        src="/media/generated/ent-kit.webp"
        alt="카탈로그와 설치 설명서, 태블릿"
        word="Library"
        card={{ title: "자료실", items: ["카탈로그", "시공 방법", "교육 자료", "규격", "도면"].map((c) => `${c} ${n(c)}`), cta: { href: "/enterprise/contact", label: "자료 요청" } }}
      />

      <section className="sm-sec">
        <ResourceList />
      </section>

      <section className="sm-sec">
        <ImagePolicy />
      </section>

      <SubBand title="찾는 자료가, 없나요?" desc="파트너 문의에 적어 주시면 준비되는 대로 먼저 보내 드립니다." img="/media/generated/ent-builder.webp" cta={[{ href: "/enterprise/contact", label: "파트너 문의" }, { href: "/enterprise/system", label: "시스템 & 하드웨어" }]} />
    </div>
  );
}
