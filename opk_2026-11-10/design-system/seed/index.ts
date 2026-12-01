/**
 * SEED 연결 한 곳 (draft-a-2, 2026-11-25) — app/layout.tsx 가 이 파일만 불러옴.
 * 순서: SEED 토큰(base) → OPK 토큰(+ --seed-* 덮기) → 쓰는 SEED 부품 CSS만 → OPK 모양(opk-seed.css)
 * 그다음 layout 에서 globals.css · 페이지 CSS 가 오므로, 지금 사이트 모양이 항상 이김(넣어도 화면이 바뀌지 않음).
 * 부품을 새로 쓰면: recipes 줄 추가 → design-system/seed/ui 에 스니펫 → docs/seed-map.md 갱신
 */
import "@seed-design/css/base.css";
import "../tokens/opk-tokens.css";
import "@seed-design/css/recipes/chip.css";
import "@seed-design/css/recipes/chip-tabs.css";
import "@seed-design/css/recipes/tabs.css";
import "@seed-design/css/recipes/action-button.css";
import "@seed-design/css/recipes/badge.css";
import "@seed-design/css/recipes/callout.css";
import "@seed-design/css/recipes/checkbox.css";
import "@seed-design/css/recipes/checkbox-group.css";
import "@seed-design/css/recipes/checkmark.css";
import "@seed-design/css/recipes/radio-group.css";
import "@seed-design/css/recipes/radiomark.css";
import "@seed-design/css/recipes/field.css";
import "@seed-design/css/recipes/field-label.css";
import "@seed-design/css/recipes/text-input.css";
import "@seed-design/css/recipes/accordion.css";
import "@seed-design/css/recipes/progress-circle.css";
import "./opk-seed.css";
import "../custom/custom.css"; // OPK 커스텀 부품 (ods-*)
