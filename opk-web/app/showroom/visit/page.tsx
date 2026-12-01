import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SimpleForm from "@/components/SimpleForm";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "쇼룸 방문 신청" };

export default function VisitPage() {
  return (
    <>
      <PageHero section="S" current="/showroom/visit" crumbs={[{ href: "/showroom", label: "쇼룸" }, { label: "방문 신청" }]} eyebrow="Visit" title={["쇼룸 방문", "신청"]} lead="전화로 바로 신청하거나 아래 신청서를 남겨 주세요. 담당자가 연락해 방문 일정을 잡아 드립니다." />
      <Container className="grid gap-16 pb-32 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="border-t border-ink">
            <div className="border-b hairline py-6">
              <p className="text-[15px] text-stone">전화 신청</p>
              <p className="mt-2 text-[24px] font-semibold text-stone">대표 전화 · 법인 설립 후 안내</p>
            </div>
            <div className="border-b hairline py-6">
              <p className="text-[15px] text-stone">쇼룸 주소</p>
              <p className="mt-2 text-[20px] font-semibold">경기 파주시 오도로 33</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <SimpleForm fields={["이름", "연락처", "회사 · 업종", "희망 날짜", "관심 도어"]} textarea="문의 내용" submit="방문 신청 보내기" />
        </div>
      </Container>
    </>
  );
}
