import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 브랜드: /brand(OPK 이야기 · 왜 이렇게 부드럽지?) · /brand/company · /brand/care 세 페이지. 예전 /brand/system은 해당 섹션으로
  async redirects() {
    return [
      { source: "/brand/system", destination: "/brand#system", permanent: false },
      { source: "/:lang(en|zh)/brand/system", destination: "/:lang/brand#system", permanent: false },
    ];
  },
};

export default nextConfig;
