import Link from "next/link";
import DoorArt from "./DoorArt";
import { ArrowIcon, Btn, GRADS } from "./sub/parts";
import { Container } from "./ui";

/** 404 — 서브페이지와 같은 디자인 언어(큰 제목 · 그라데이션 카드 · 둥근 버튼 · 바로가기 카드) */
const LINKS = [
  { href: "/doors", label: "도어 시스템", desc: "8종 한눈에 보기" },
  { href: "/technology", label: "기술", desc: "연동·감속·레일" },
  { href: "/resources", label: "자료실", desc: "카탈로그·도면·영상" },
  { href: "/showroom", label: "파주 쇼룸", desc: "직접 열어 보기" },
];

export default function NotFoundView() {
  return (
    <section className="pt-[72px]">
      <Container className="pb-24 pt-10 md:pb-32 md:pt-16">
        <div className="relative grid overflow-hidden rounded-[32px] px-6 py-12 md:px-12 md:py-16 lg:grid-cols-12 lg:items-center" style={{ background: GRADS[0] }}>
          <div className="relative lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[14px] font-semibold text-[#4e5968] backdrop-blur-md">
              <span className="num">404</span> · Page not found
            </span>
            <h1 className="mt-8 text-[40px] font-semibold leading-[1.12] tracking-[-0.045em] md:text-[64px]">이 문은<br />열리지 않습니다</h1>
            <p className="mt-6 max-w-md text-[18px] leading-[1.75] text-graphite">찾으시는 페이지가 없거나 주소가 바뀌었습니다. 아래에서 다른 문을 열어 보세요.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn href="/">홈으로 <ArrowIcon /></Btn>
              <Btn href="/quote" tone="soft">견적 문의</Btn>
            </div>
          </div>
          <div className="relative mt-12 flex items-center justify-center lg:col-span-5 lg:mt-0">
            <span className="num pointer-events-none absolute select-none text-[160px] font-bold leading-none tracking-[-0.06em] text-[#191f28]/[0.06] md:text-[220px]" aria-hidden>404</span>
            <DoorArt kind="three" open={0} className="relative h-64 md:h-80" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="group flex flex-col justify-between gap-8 rounded-[24px] bg-paper-2 p-6 transition-colors hover:bg-paper-3 md:p-7">
              <span className="flex h-10 w-10 items-center justify-center self-end rounded-full bg-white text-ink"><ArrowIcon /></span>
              <span>
                <span className="block text-[19px] font-semibold tracking-[-0.03em] text-ink">{l.label}</span>
                <span className="mt-1 block text-[15px] text-[#6b7684]">{l.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
