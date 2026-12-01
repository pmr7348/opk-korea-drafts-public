import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 브랜드: /brand(OPK 이야기 · 왜 이렇게 부드럽지?) · /brand/company · /brand/care 세 페이지. 예전 /brand/system은 해당 섹션으로
  async redirects() {
    return [
      { source: "/brand/system", destination: "/brand#system", permanent: false },
      // 11-26 a-2: 목록은 「중문 종류」(/doors/all) 하나 — 예전 방식별 · 공간별 · 느낌별 · 디자인 모음 목록 주소는 그 조건이 걸린 목록으로(공간 · 느낌은 영문 이름으로 넘기고 목록이 한글로 바꿈 — 한글은 Location 헤더에 못 넣음)
      { source: "/doors/:method(perfect-sliding|two-panel-sliding|bi-parting-sliding|pocket|hidden-hanger|folding|pivot|swing)", destination: "/doors/all?method=:method", permanent: false },
      { source: "/doors/spaces/living", destination: "/doors/all?space=living", permanent: false },
      { source: "/doors/spaces/between", destination: "/doors/all?space=between", permanent: false },
      { source: "/doors/spaces/dress", destination: "/doors/all?space=dress", permanent: false },
      { source: "/doors/spaces/bath", destination: "/doors/all?space=bath", permanent: false },
      { source: "/doors/spaces/entrance", destination: "/doors/all?space=entrance", permanent: false },
      { source: "/doors/spaces/kitchen", destination: "/doors/all?space=kitchen", permanent: false },
      { source: "/doors/styles/light-minimal", destination: "/doors/all?style=light-minimal", permanent: false },
      { source: "/doors/styles/black-line", destination: "/doors/all?style=black-line", permanent: false },
      { source: "/doors/styles/soft-privacy", destination: "/doors/all?style=soft-privacy", permanent: false },
      { source: "/doors/styles/warm-tone", destination: "/doors/all?style=warm-tone", permanent: false },
      { source: "/doors/styles/art-point", destination: "/doors/all?style=art-point", permanent: false },
      { source: "/doors/designs", destination: "/doors/all", permanent: false },
    ];
  },
};

export default nextConfig;
