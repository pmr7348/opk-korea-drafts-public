"use client";

import { useState } from "react";
import { Chip } from "@/design-system/seed/ui/chip";
import { Checkbox } from "@/design-system/seed/ui/checkbox";
import { TextField, TextFieldInput } from "@/design-system/seed/ui/text-field";
import { Callout } from "@/design-system/seed/ui/callout";
import { ChoiceCard, PlayButton, Badge, Pagination, Sheet, SlideDots, Button, InfoRows } from "@/design-system/custom";
import { TabsRoot, TabsList, TabsTrigger } from "@/design-system/seed/ui/tabs";
import { ChipTabsRoot, ChipTabsList, ChipTabsTrigger } from "@/design-system/seed/ui/chip-tabs";

/** 문서 미리보기 — 눌러 볼 수 있는 것(상태가 있는 것)만 여기. 모양만 보는 것은 각 페이지에 바로 */

export function ChipRadioDemo() {
  const [v, setV] = useState("오후");
  return (
    <Chip.RadioRoot className="opk-chips" aria-label="희망 시간대" value={v} onValueChange={(x) => x && setV(x)} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {["오전", "오후", "상관없음"].map((t) => (
        <Chip.RadioItem key={t} value={t} variant="outlineWeak" size="large">
          <Chip.Label>{t}</Chip.Label>
        </Chip.RadioItem>
      ))}
    </Chip.RadioRoot>
  );
}

export function ChipToggleDemo() {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} role="group" aria-label="문을 달 공간">
      {["현관", "거실", "주방", "드레스룸"].map((t, i) => (
        <Chip.Toggle key={t} variant="outlineWeak" size="large" defaultChecked={i === 1} className="opk-chips">
          <Chip.Label>{t}</Chip.Label>
        </Chip.Toggle>
      ))}
    </div>
  );
}

export function CheckboxDemo() {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <Checkbox tone="neutral" size="large" label="개인정보 수집과 이용에 동의해요 (필수)" defaultChecked />
      <Checkbox tone="neutral" size="large" label="출시 소식을 문자로 받을게요 (선택)" />
      <Checkbox tone="neutral" size="large" label="고를 수 없는 항목" disabled />
    </div>
  );
}

export function TextFieldDemo({ invalid }: { invalid?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <TextField label="휴대폰 번호" description={invalid ? undefined : "숫자만 적어 주세요. 상담 일정을 문자로 알려 드려요."} errorMessage={invalid ? "01로 시작하는 10~11자리 번호를 적어 주세요." : undefined} invalid={invalid} required>
        <TextFieldInput placeholder="01012345678" inputMode="numeric" defaultValue={invalid ? "123456789" : undefined} />
      </TextField>
    </div>
  );
}

export function CalloutDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 520, display: "grid", gap: 12 }}>
      <Callout tone="neutral" title="쇼룸은 오픈 준비 중이에요" description="2027년 상반기에 열어요. 지금은 전화 상담과 집 방문 실측을 신청할 수 있어요." />
      <Callout tone="critical" description="휴대폰 번호를 다시 확인해 주세요." />
    </div>
  );
}

const WAYS = [
  { v: "쇼룸 방문", en: "Showroom", img: "/media/partners/pp-dealer.webp", meta: ["오픈 준비 중", "약 1시간", "상담 무료"] },
  { v: "전화 상담", en: "Call", img: "/media/contact/ct-call.webp", meta: ["평일 09:00~18:00", "전화 상담 무료"] },
  { v: "집 방문 실측", en: "Home visit", img: "/media/showroom/sr-homevisit.webp", meta: ["서울, 경기, 인천", "약 40분"] },
];
export function ChoiceCardDemo() {
  const [v, setV] = useState("전화 상담");
  return (
    <div className="ds-choice-grid" role="radiogroup" aria-label="상담 방법">
      {WAYS.map((w) => (
        <ChoiceCard key={w.v} name="ds-way" value={w.v} checked={v === w.v} onChange={setV} img={w.img} label={w.en} title={w.v} meta={w.meta} desc="이 카드는 문서 예시예요." />
      ))}
    </div>
  );
}

export function PlayDemo() {
  const [on, setOn] = useState(false);
  return (
    <figure style={{ position: "relative", margin: 0, width: 280, aspectRatio: "4 / 5", overflow: "hidden", background: "#efefef" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/doors/hidden-hanger-1.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: on ? "grayscale(1) brightness(1.1)" : "none", transition: "filter .4s" }} />
      <span style={{ position: "absolute", left: 12, bottom: 12 }}>
        <PlayButton on={on} label="행거도어 여는 모습 3D로 보기" onClick={() => setOn((x) => !x)} />
      </span>
      <span style={{ position: "absolute", right: 12, bottom: 16 }}>
        <Badge dot={on}>{on ? "열리는 모습" : "3D"}</Badge>
      </span>
    </figure>
  );
}

/* 11-26 이동 부품 */
export function TabsDemo({ items = ["전체 21", "카탈로그 9", "규격 1", "도면 4", "영상 7"] }: { items?: string[] }) {
  return (
    <TabsRoot triggerLayout="hug" size="medium" defaultValue={items[0]} style={{ width: "100%" }}>
      <TabsList aria-label="자료 종류">
        {items.map((t) => (
          <TabsTrigger key={t} value={t}>
            {t}
          </TabsTrigger>
        ))}
      </TabsList>
    </TabsRoot>
  );
}
export function ChipTabsDemo() {
  return (
    <ChipTabsRoot size="medium" variant="neutralSolid" defaultValue="3D">
      <ChipTabsList aria-label="보기 방식">
        <ChipTabsTrigger value="3D">3D</ChipTabsTrigger>
        <ChipTabsTrigger value="도면">도면</ChipTabsTrigger>
      </ChipTabsList>
    </ChipTabsRoot>
  );
}
export function PaginationDemo({ pages = 4 }: { pages?: number }) {
  const [pg, setPg] = useState(1);
  const per = 16, total = pages * per - 8;
  return <Pagination page={pg} pages={pages} onChange={setPg} info={`${total}개 중 ${(pg - 1) * per + 1}~${Math.min(pg * per, total)}`} />;
}

/* 11-26 2순위 */
export function SheetDemo({ size = "medium" }: { size?: "large" | "medium" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="line" onClick={() => setOpen(true)}>
        시트 열어 보기
      </Button>
      <Sheet open={open} onClose={() => setOpen(false)} size={size} eyebrow="Customize" title="내 문 맞춰 보기" foot={<Button onClick={() => setOpen(false)}>이 구성으로 상담 신청</Button>}>
        <InfoRows rows={[{ k: "프레임", v: "밀크 화이트" }, { k: "유리", v: "투명 유리" }, { k: "손잡이", v: "일자 손잡이" }]} />
      </Sheet>
    </>
  );
}
export function DotsDemo({ tone = "light", orientation = "horizontal" }: { tone?: "light" | "dark"; orientation?: "horizontal" | "vertical" }) {
  const [k, setK] = useState(0);
  return <SlideDots count={4} current={k} onSelect={setK} tone={tone} orientation={orientation} labels={["OPK 영상", "첫 화면", "쇼룸", "엔터프라이즈"]} />;
}

/* ═════ 11-26 상태 그림 — SEED 는 실제 SEED 로(고름 · 비활성 · 오류는 속성, 올림 · 초점은 dsx-force-* 로 같은 값 고정) ═════ */
const noop = () => {};
const Cell = ({ t, children, cls }: { t: string; children: React.ReactNode; cls?: string }) => (
  <figure>
    <div className={cls}>{children}</div>
    <figcaption>{t}</figcaption>
  </figure>
);
export function ChipStatesDemo() {
  const one = (label: string, opts: { checked?: boolean; disabled?: boolean } = {}) => (
    <Chip.Toggle variant="outlineWeak" size="large" checked={!!opts.checked} disabled={opts.disabled} onCheckedChange={noop}>
      <Chip.Label>{label}</Chip.Label>
    </Chip.Toggle>
  );
  return (
    <div className="dsx-states">
      <Cell t="기본">{one("오전")}</Cell>
      <Cell t="올림 (선 검정)" cls="dsx-force-hover">{one("오전")}</Cell>
      <Cell t="고름">{one("오후", { checked: true })}</Cell>
      <Cell t="키보드 초점" cls="dsx-force-focus">{one("오전")}</Cell>
      <Cell t="비활성">{one("마감", { disabled: true })}</Cell>
    </div>
  );
}
export function CheckboxStatesDemo() {
  const one = (label: string, opts: { checked?: boolean; disabled?: boolean } = {}) => <Checkbox tone="neutral" size="large" label={label} checked={!!opts.checked} disabled={opts.disabled} onCheckedChange={noop} />;
  return (
    <div className="dsx-states dsx-states--3">
      <Cell t="기본">{one("소식 받기")}</Cell>
      <Cell t="올림" cls="dsx-force-hover">{one("소식 받기")}</Cell>
      <Cell t="고름">{one("소식 받기", { checked: true })}</Cell>
      <Cell t="키보드 초점" cls="dsx-force-focus">{one("소식 받기")}</Cell>
      <Cell t="비활성">{one("소식 받기", { disabled: true })}</Cell>
      <Cell t="비활성 · 고름">{one("소식 받기", { checked: true, disabled: true })}</Cell>
    </div>
  );
}
export function TextFieldStatesDemo() {
  const one = (o: { v?: string; invalid?: boolean; disabled?: boolean } = {}) => (
    <div style={{ width: 200 }}>
      <TextField label="이름" invalid={o.invalid} disabled={o.disabled} errorMessage={o.invalid ? "이름을 적어 주세요." : undefined}>
        <TextFieldInput placeholder="홍길동" value={o.v ?? ""} onChange={noop} />
      </TextField>
    </div>
  );
  return (
    <div className="dsx-states">
      <Cell t="기본 (자리 글)">{one()}</Cell>
      <Cell t="값 있음">{one({ v: "김다솜" })}</Cell>
      <Cell t="초점 (잉크 2px)" cls="dsx-force-focus">{one({ v: "김다" })}</Cell>
      <Cell t="오류 (빨강 2px + 글)">{one({ invalid: true })}</Cell>
      <Cell t="비활성">{one({ disabled: true })}</Cell>
    </div>
  );
}
export function ChoiceStatesDemo() {
  const w = WAYS[1];
  const one = (checked: boolean, n: string) => <ChoiceCard name={"ds-st-" + n} value={w.v} checked={checked} onChange={noop} img={w.img} label={w.en} title={w.v} meta={w.meta.slice(0, 1)} />;
  return (
    <div className="dsx-states dsx-states--wide">
      <Cell t="기본 (회색 선 1px)">{one(false, "a")}</Cell>
      <Cell t="올림 (사진만 1.05)" cls="dsx-force-hover">{one(false, "b")}</Cell>
      <Cell t="고름 (먹색 2px + 체크 + 진초록 제목)">{one(true, "c")}</Cell>
      <Cell t="키보드 초점 (바깥 2px)" cls="dsx-force-focus">{one(false, "d")}</Cell>
    </div>
  );
}
