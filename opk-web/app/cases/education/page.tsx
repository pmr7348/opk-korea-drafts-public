import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MediaSlot from "@/components/MediaSlot";
import SimpleForm from "@/components/SimpleForm";
import { Container, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "한국 시공 교육" };

const steps = ["개구부 실측", "상부 레일 고정", "문짝 거치", "연동 벨트 · 댐퍼 조정", "바닥 핀 가이드 · 마감"];

export default function EducationPage() {
  return (
    <>
      <PageHero section="3" current="/cases/education" crumbs={[{ href: "/cases", label: "시공 사례" }, { label: "한국 시공 교육" }]} eyebrow="Education" title={["처음 시공하는 팀도", "직접 익힙니다"]} lead="파주 쇼룸에서 시공 기사와 시공업체에 OPK 시스템 시공을 교육합니다." aside={<MediaSlot label="교육 현장 사진" door="three" open={0.2} className="aspect-[4/3]" />} />
      <section className="section-y !pt-10">
        <Container>
          <SectionHead eyebrow="Curriculum" title={["3연동 중문 시공", "다섯 단계"]} />
          <ol className="grid gap-px bg-line md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s} className="bg-paper p-6"><span className="num text-[15px] text-mountain">STEP {i + 1}</span><p className="mt-8 text-[18px] font-semibold">{s}</p></li>
            ))}
          </ol>
          <div className="mt-20 overflow-x-auto">
            <table className="w-full min-w-[600px] border-t border-ink text-left text-[17px]">
              <thead><tr className="border-b hairline text-[14px] text-stone"><th className="py-4 font-normal">과정</th><th className="font-normal">대상</th><th className="font-normal">장소</th><th className="font-normal">일정</th></tr></thead>
              <tbody>
                <tr className="border-b hairline"><td className="py-5 font-semibold">기본 시공</td><td>시공 기사</td><td>파주 쇼룸</td><td className="text-stone">확인 중</td></tr>
                <tr className="border-b hairline"><td className="py-5 font-semibold">3연동 심화</td><td>시공사</td><td>파주 쇼룸</td><td className="text-stone">확인 중</td></tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>
      <section className="bg-paper-2 py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow text-mountain">Apply</p><h2 className="mt-5 text-[32px] font-semibold tracking-tight">교육 신청</h2></div>
          <div className="lg:col-span-7 lg:col-start-6"><SimpleForm fields={["회사명", "담당자", "연락처", "참가 인원"]} submit="교육 신청 보내기" /></div>
        </Container>
      </section>
    </>
  );
}
