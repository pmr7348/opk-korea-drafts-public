import type { NextConfig } from "next";

/** 이전 사이트맵(v2.2) 주소 → PRD(2026-10) 주소. 카카오톡 등으로 퍼진 옛 링크가 끊기지 않게 한다 */
const moved: [string, string][] = [
  ["/company/korea", "/company/opk-korea"],
  ["/company/location", "/company/opk-korea#location"],
  ["/company/europe", "/company/global"],
  ["/company/dealer", "/company/opk-korea"],
  ["/company/brand", "/company/brands/opk-de"],
  ["/company/brand/:slug", "/company/brands/:slug"],
  ["/company/brands", "/company/brands/opk-de"],
  ["/systems", "/doors"],
  ["/systems/2-doors", "/doors/two-panel-sliding"],
  ["/systems/synchro", "/doors/bi-parting-sliding"],
  ["/systems/hanger-hidden", "/doors/hidden-hanger"],
  ["/systems/:slug(perfect-sliding|pocket|folding|pivot|swing)", "/doors/:slug"],
  ["/systems/:path*", "/doors"],
  ["/hardware", "/technology#system"],
  ["/technology/no-floor-rail", "/technology#system"],
  ["/technology/soft-closing", "/technology#damping"],
  ["/technology/concealed", "/technology#hidden"],
  ["/technology/:slug", "/technology"],
  ["/downloads", "/resources"],
  ["/downloads/cad", "/resources?type=drawing"],
  ["/downloads/:type(catalog|manual|video)", "/resources?type=:type"],
  ["/downloads/:path*", "/resources"],
  ["/showroom/visit", "/showroom#visit"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};
export default nextConfig;
