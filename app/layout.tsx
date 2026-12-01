import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@seed-design/css/base.css"; // 당근 SEED 디자인 토큰 (11-23)
import "./opk-tokens.css"; // OPK 디자인 토큰(--opk-*) + SEED 연결
// SEED 부품 CSS — 쓰는 부품만(전체 all.css 441KB 대신)
import "@seed-design/css/recipes/field.css";
import "@seed-design/css/recipes/field-label.css";
import "@seed-design/css/recipes/text-input.css";
import "@seed-design/css/recipes/checkbox.css";
import "@seed-design/css/recipes/checkbox-group.css";
import "@seed-design/css/recipes/checkmark.css";
import "@seed-design/css/recipes/radio.css";
import "@seed-design/css/recipes/radio-group.css";
import "@seed-design/css/recipes/radiomark.css";
import "@seed-design/css/recipes/chip.css";
import "@seed-design/css/recipes/callout.css";
import "@seed-design/css/recipes/badge.css";
import "@seed-design/css/recipes/side-panel.css";
import "@seed-design/css/recipes/bottom-sheet.css";
import "@seed-design/css/recipes/bottom-sheet-handle.css";
import "@seed-design/css/recipes/tabs.css";
import "@seed-design/css/recipes/chip-tabs.css";
import "@seed-design/css/recipes/accordion.css";
import "@seed-design/css/recipes/select.css";
import "@seed-design/css/recipes/select-trigger.css";
import "@seed-design/css/recipes/select-item.css";
import "@seed-design/css/recipes/attachment-input.css";
import "@seed-design/css/recipes/attachment-input-trigger.css";
import "@seed-design/css/recipes/attachment-input-item.css";
import "@seed-design/css/recipes/progress-circle.css";
import "@seed-design/css/recipes/date-picker.css";
import "@seed-design/css/recipes/wheel-picker.css";
import "./opk-components.css"; // SEED 부품 위 OPK 모양
import "./globals.css";

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "하이엔드 중문을, 우리 집에. 맞춤 고급 중문 OPK 시스템 · 파주 쇼룸 · 엔터프라이즈.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-seed="" data-seed-color-mode="light-only" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
