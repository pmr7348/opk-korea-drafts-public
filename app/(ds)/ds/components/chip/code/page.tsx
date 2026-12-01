import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "선택 칩 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Chip", title: "선택 칩", desc: "SEED Chip 을 outlineWeak, size large 로 쓰고 묶음에 opk-chips 를 붙여요.", seed: "Chip", where: "seed-design/ui/chip.tsx",
  base: "/ds/components/chip",
  importCode: `import { Chip } from "seed-design/ui/chip";`,
  examples: [
    { id: "ex-radio", title: "하나만 고름", code: `<Chip.RadioRoot className="opk-chips" aria-labelledby="c-time-lb" value={time} onValueChange={(v) => v && setTime(v)}>
  {TIMES.map((t) => (
    <Chip.RadioItem key={t} value={t} variant="outlineWeak" size="large">
      <Chip.Label>{t}</Chip.Label>
    </Chip.RadioItem>
  ))}
</Chip.RadioRoot>
<input type="hidden" name="time" value={time} />` },
    { id: "ex-toggle", title: "여러 개 고름", code: `<div className="opk-chips" role="group" aria-labelledby="c-space-lb">
  {SPACES.map((s) => (
    <Chip.Toggle key={s} variant="outlineWeak" size="large" inputProps={{ name: "space", value: s }}>
      <Chip.Label>{s}</Chip.Label>
    </Chip.Toggle>
  ))}
</div>` },
    { id: "ex-server", title: "서버 컴포넌트에서", text: "Chip.RadioRoot 처럼 묶음 이름으로 부르는 방식은 클라이언트 컴포넌트에서만 돼요. 서버 컴포넌트에서는 RadioChipRoot, RadioChipItem, ToggleChip, ChipLabel 을 따로 불러요.", code: `import { ChipLabel, RadioChipItem, RadioChipRoot, ToggleChip } from "seed-design/ui/chip";` },
  ],
  demo: "selchip-kinds",
  props: [
    { name: "variant", type: "\"outlineWeak\"", desc: "OPK 는 이것 하나" },
    { name: "size", type: "\"large\"", desc: "44px" },
    { name: "value / onValueChange", type: "string", desc: "RadioRoot — 고른 값" },
    { name: "inputProps", type: "InputHTMLAttributes", desc: "Toggle — 숨은 input 의 name, value(폼 제출)" },
    { name: "disabled", type: "boolean", def: "false", desc: "사용 안 함" },
  ],
  seedDoc: "seed-design.io/react/components/chip",
  css: [[".opk-chips", "묶음 — 줄바꿈, 8px 간격"], [".seed-chip__root--variant_outlineWeak", "1px 연한 선, 흰 바탕"], [".opk-chips [data-checked]", "잉크 바탕 + 흰 글"], [".seed-chip__label", "14px 중간 굵기"]],
  cssNote: "모두 app/opk-components.css 의 「칩」 묶음에 있어요.",
}} />;
}
