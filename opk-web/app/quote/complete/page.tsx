import type { Metadata } from "next";
import { ArrowIcon, Btn, GRADS } from "@/components/sub/parts";
import { Container } from "@/components/ui";
import DoorArt from "@/components/DoorArt";
import { contact, TBA } from "@/content/company";

export const metadata: Metadata = { title: "문의 완료", robots: { index: false } };

export default function CompletePage() {
  return (
    <section className="pt-[72px]">
      <Container className="pb-24 pt-10 md:pb-32 md:pt-16">
        <div className="flex flex-col items-center rounded-[32px] px-6 py-16 text-center md:py-24" style={{ background: GRADS[0] }} role="status">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mountain text-white shadow-[0_0_0_10px_rgba(0,82,60,.12)]"><svg viewBox="0 0 20 20" className="h-7 w-7" aria-hidden><path d="M4 10l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg></span>
          <p className="eyebrow mt-10 text-mountain">Received</p>
          <h1 className="mt-5 text-[36px] font-semibold leading-[1.15] tracking-[-0.045em] md:text-[56px]">문의를 받았습니다</h1>
          <p className="mt-5 max-w-md text-[18px] leading-[1.75] text-graphite">담당자가 영업일 기준 1~2일 안에 전화나 메일로 연락드립니다. 그동안 카탈로그와 도어 시스템을 확인해 보세요.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Btn href="/resources?type=catalog">카탈로그 받기 <ArrowIcon /></Btn>
            <Btn href="/doors" tone="soft">도어 시스템 보기</Btn>
          </div>
          <p className="mt-8 text-[15px] text-[#4e5968]">급하시면 대표 전화 · <span className="font-semibold text-[#191f28]">{contact.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : TBA}</span></p>
          <DoorArt kind="three" open={1} className="mt-12 h-32 opacity-80" />
        </div>
      </Container>
    </section>
  );
}
