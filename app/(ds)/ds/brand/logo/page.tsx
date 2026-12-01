import { DoDont, H2, P, PageHead, Table } from "@/components/ds/blocks";

export const metadata = { title: "로고" };

const Logo = ({ src, bg, label, w = 120 }: { src: string; bg: string; label: string; w?: number }) => (
  <figure className="ds-logo-tile" style={{ background: bg }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt={`OPK 로고 ${label}`} style={{ width: w }} />
    <figcaption style={{ color: bg === "#fff" || bg === "#f3f4f5" ? "#555d6d" : "rgba(255,255,255,.7)" }}>{label}</figcaption>
  </figure>
);

export default function LogoPage() {
  return (
    <>
      <PageHead k="Brand / Logo" title="로고" desc="OPK 로고는 둥근 소문자 opk와 k 오른쪽의 초록 반원, 등록상표 표시(®)로 이루어져 있어요. 모양과 색은 바꾸지 않고, 바탕에 따라 세 가지 파일 중 하나를 써요." />

      <H2 id="files">파일</H2>
      <div className="ds-logo-grid">
        <Logo src="/media/opk-logo-dark.png" bg="#fff" label="dark — 흰 바탕, 밝은 바탕" />
        <Logo src="/media/opk-logo-light.png" bg="#111" label="light — 검정 바탕(초록 반원 유지)" />
        <Logo src="/media/opk-logo-white.png" bg="#555d6d" label="white — 사진 위, 단색이 필요할 때" />
      </div>
      <Table
        head={["파일", "형식", "쓰는 곳"]}
        rows={[
          [<code key="a">/media/opk-logo-dark.png</code>, "검정 글자 + 초록 반원, PNG 353 × 195 투명", "헤더, 흰 바탕 문서(이 문서 위 막대)"],
          [<code key="d">/media/opk-logo-light.png</code>, "흰 글자 + 초록 반원, PNG 353 × 195 투명", "검정 바탕(사이트 푸터)"],
          [<code key="b">/media/opk-logo-white.png</code>, "모두 흰색, PNG 353 × 195 투명", "사진 위, 초록이 묻히는 바탕"],
          [<code key="c">/media/opk-logo-white.svg</code>, "모두 흰색, SVG", "크게 쓸 때(선명함 유지)"],
        ]}
      />

      <H2 id="space">여백과 크기</H2>
      <div className="ds-logo-space" aria-hidden="true">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="" />
        </div>
      </div>
      <Table
        head={["항목", "값"]}
        rows={[
          ["둘레 여백", "로고 높이의 1/2 이상(점선 안에는 글, 사진, 선을 두지 않음)"],
          ["최소 폭", "화면 56px"],
          ["헤더", "PC 84px(칸 폭의 64%까지), 폰 56 ~ 64px"],
          ["대체 글", "링크일 때 aria-label=\"OPK 홈\", 그림만 있을 때 alt=\"OPK\""],
        ]}
      />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "바탕에 맞는 파일", text: "흰 바탕엔 dark, 검정 바탕엔 light, 사진 위엔 white를 써요.", demo: <><Logo src="/media/opk-logo-dark.png" bg="#fff" label="" w={88} /><Logo src="/media/opk-logo-light.png" bg="#111" label="" w={88} /></> },
          { ok: false, title: "늘리거나 눌러 쓰기", text: "가로세로 비율을 바꾸지 않아요.", demo: <figure className="ds-logo-tile" style={{ background: "#fff" }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/media/opk-logo-dark.png" alt="" style={{ width: 150, height: 40 }} /></figure> },
          { ok: false, title: "색 바꾸기", text: "글자를 초록으로 칠하거나 반원 색을 바꾸지 않아요. 초록은 반원에만 있어요.", demo: <span style={{ fontFamily: "Satoshi", fontSize: 44, fontWeight: 700, color: "#6eb92b", letterSpacing: "-0.04em" }}>opk</span> },
          { ok: false, title: "복잡한 사진 위", text: "밝고 복잡한 사진 위에서는 읽히지 않아요. 어두운 면이나 단색 바탕에 둬요." },
        ]}
      />
    </>
  );
}
