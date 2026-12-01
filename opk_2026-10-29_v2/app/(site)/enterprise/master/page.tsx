import type { Metadata } from "next";
import { enterpriseNav } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubSecHead } from "@/components/site/sub";
import { EntPhoto, MasterBadge, MasterBlock, MasterOrders, MasterPromise, MasterWho, Safety } from "@/components/site/EntSections";

export const metadata: Metadata = { title: "OPK 마스터 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › OPK 마스터 (11/05 PM 2차) — 배지 · 머리 → 사진 + 되는 길 카드 → 이런 분과(개인 기사 · 시공 업체, 사진)
 * → 가입부터 첫 주문까지 → 주문은 이렇게(원칙 4) → 고객에게 한 약속(2D 4단계) → 안전 · 자격 원칙 → 띠(관심 등록).
 * 제도 · 주문 배정 · 앱은 본사 확인 전 (가)
 */
export default function MasterPage() {
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "OPK 마스터", href: "/enterprise/master" }]}
        tabs={enterpriseNav}
        current="/enterprise/master"
        en="OPK Master"
        title={
          <>
            <MasterBadge />
            중문의 가치를
            <br />
            완성하는 전문가
          </>
        }
        desc="OPK 교육을 받은 기사 · 업체가 주문을 받아 실측 · 설치 · A/S까지 맡는 시공 파트너입니다. 설치한 문에 QR로 이력이 남습니다."
        meta={[{ k: "대상", v: "개인 시공 기사 · 시공 업체" }, { k: "과정", v: "관심 등록 · 인증 · 교육 · 주문" }, { k: "교육 일정", v: "확인 중" }]}
      />
      <EntPhoto
        src="/media/generated/ent-master.webp"
        alt="OPK 마스터가 문 달 곳을 재는 모습"
        word="Master"
        card={{ title: "마스터가 되는 길", items: ["관심 등록", "사업자 인증 · 소속 승인", "OPK 교육 · 평가", "주문 받기 시작"], cta: { href: "/enterprise/contact?type=%EC%8B%9C%EA%B3%B5+%EA%B8%B0%EC%82%AC+%28OPK+%EB%A7%88%EC%8A%A4%ED%84%B0%29", label: "관심 등록" } }}
      />

      <section className="sm-sec">
        <SubSecHead title="이런 분과 함께합니다" note="같은 자격이면 같은 일을 맡습니다." />
        <MasterWho />
      </section>

      <section className="sm-sec">
        <SubSecHead title="가입부터 첫 주문까지" note="제출 자료 목록은 확정되면 안내드립니다." />
        <MasterBlock />
      </section>

      <section className="sm-sec">
        <SubSecHead title="주문은 이렇게 받습니다" note="운영 원칙입니다. 세부 기준은 확정되면 안내드립니다." />
        <MasterOrders />
      </section>

      <section className="sm-sec">
        <SubSecHead title="고객에게 한 약속을, 마스터가 지킵니다" link={{ href: "/brand/care", label: "끝까지 책임" }} />
        <MasterPromise />
      </section>

      <section className="sm-sec">
        <Safety />
      </section>

      <SubBand title="OPK의 이름으로, 시공할 마스터를 찾습니다" desc="관심 등록을 남기면, 교육 일정이 정해지는 대로 먼저 연락드립니다." img="/media/generated/care-install.webp" cta={[{ href: "/enterprise/contact?type=%EC%8B%9C%EA%B3%B5+%EA%B8%B0%EC%82%AC+%28OPK+%EB%A7%88%EC%8A%A4%ED%84%B0%29", label: "관심 등록" }, { href: "/enterprise/resources", label: "자료실" }]} />
    </div>
  );
}
