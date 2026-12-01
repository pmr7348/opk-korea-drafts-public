import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MediaSlot from "@/components/MediaSlot";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = { title: "VR · 3D 쇼룸" };

export default function VRPage() {
  return (
    <>
      <PageHero section="3" current="/cases/vr" crumbs={[{ href: "/cases", label: "시공 사례" }, { label: "VR · 3D 쇼룸" }]} eyebrow="Coming soon" title={["화면 속에서", "쇼룸을 걷다"]} lead="360° 쇼룸 투어, 내 현관에 놓아 보는 AR, 도어 튜토리얼을 준비하고 있습니다." />
      <Container className="pb-32">
        <MediaSlot tone="dark" label="3D 가상 쇼룸 뷰어" door="three" open={0.5} className="aspect-[16/9] w-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="eyebrow border border-paper/30 bg-ink/60 px-5 py-3 text-paper backdrop-blur">준비 중</span>
          </div>
        </MediaSlot>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {["360° VR 투어", "AR로 내 현관에 놓기", "도어 튜토리얼"].map((t, i) => (
            <div key={t} className="border hairline p-8"><span className="num text-[15px] text-mountain">0{i + 1}</span><p className="mt-10 text-[20px] font-semibold">{t}</p></div>
          ))}
        </div>
        <div className="mt-16"><Button href="/showroom" variant="line">파주 쇼룸 안내</Button></div>
      </Container>
    </>
  );
}
