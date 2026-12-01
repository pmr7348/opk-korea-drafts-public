import { Button, Container } from "./ui";
import DoorArt from "./DoorArt";
import Reveal from "./Reveal";

export default function QuoteCTA({ product }: { product?: string }) {
  const q = product ? `/quote?product=${product}` : "/quote";
  return (
    <section className="bg-paper-2">
      <Container className="grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
        <Reveal className="md:col-span-7">
          <p className="eyebrow text-mountain">Quote</p>
          <h2 className="mt-5 text-[30px] font-semibold leading-[1.2] tracking-[-0.03em] md:text-[44px]">
            현장에 맞는 견적을
            <br />
            <span className="pl-[1.2em] md:pl-[2em]">받아 보세요</span>
          </h2>
          <p className="mt-6 max-w-md text-[18px] leading-relaxed text-graphite">현장 정보만 남겨 주시면 담당자가 사양과 견적을 보내 드립니다. 메일, 전화, 카카오톡 모두 가능합니다.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={q}>견적 문의</Button>
            <Button href="/resources?type=catalog" variant="line">카탈로그 받기</Button>
          </div>
        </Reveal>
        <div className="hidden md:col-span-4 md:col-start-9 md:block">
          <DoorArt kind="three" open={0.55} className="w-full" />
        </div>
      </Container>
    </section>
  );
}
