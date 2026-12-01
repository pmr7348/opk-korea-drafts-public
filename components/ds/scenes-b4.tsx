import { ChipLabel, RadioChipItem, RadioChipRoot, ToggleChip } from "seed-design/ui/chip";
import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";
import GFooter from "@/components/g/GFooter";
import { designs, getMethod } from "@/content/site";
import FrameMarkers from "./FrameMarkers";
import ForceOn from "./ForceOn";
import { DateDemo, DropdownDemo, PanelDemo } from "./demos-b4";
import DoorPreview3D from "@/components/site/DoorPreview3D";

/**
 * 부품 상세 4묶음 미리보기 장면 — 선택 칩, 날짜 고르기, 파일 첨부, 옆 패널, 푸터, 드롭다운.
 * 사이트와 같은 부품 · className · props (상담 신청, 파트너 문의, 디자인 상세, 엔터프라이즈 시스템)
 */
const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;
const TIMES = ["오전", "오후", "상관없음"];
const SPACES = ["현관", "거실", "주방", "드레스룸"];
const chipN = (i: number) => `.dsf-chip-st .seed-chip__root:nth-child(${i})`;
const d0 = designs.filter((d) => d.space === "거실")[0];

export const SCENES_B4: Record<string, React.ReactNode> = {
  /* ── 선택 칩 ── */
  "selchip-anatomy": (
    <div className="opk-form dsf-anat dsf-chip-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-chip-anat .ct-lb", at: "l" },
          { n: 2, sel: ".dsf-chip-anat .seed-chip__root:not([data-checked])", at: "b" },
          { n: 3, sel: ".dsf-chip-anat .seed-chip__root[data-checked]", at: "b" },
        ]}
      >
        <p className="ct-lb">희망 시간대</p>
        <RadioChipRoot className="opk-chips" aria-label="희망 시간대" defaultValue="오후">
          {TIMES.map((t) => (
            <RadioChipItem key={t} value={t} variant="outlineWeak" size="large">
              <ChipLabel>{t}</ChipLabel>
            </RadioChipItem>
          ))}
        </RadioChipRoot>
      </FrameMarkers>
    </div>
  ),
  "selchip-kinds": (
    <div className="opk-form dsf-col dsf-pad">
      <Label>하나만 고름 — Chip.RadioRoot + RadioItem (희망 시간대)</Label>
      <RadioChipRoot className="opk-chips" aria-label="희망 시간대" defaultValue="오전">
        {TIMES.map((t) => (
          <RadioChipItem key={t} value={t} variant="outlineWeak" size="large">
            <ChipLabel>{t}</ChipLabel>
          </RadioChipItem>
        ))}
      </RadioChipRoot>
      <Label>여러 개 고름 — Chip.Toggle (문을 달 공간)</Label>
      <div className="opk-chips" role="group" aria-label="문을 달 공간">
        {SPACES.map((s, i) => (
          <ToggleChip key={s} variant="outlineWeak" size="large" defaultChecked={i === 1 || i === 2} inputProps={{ name: "space", value: s }}>
            <ChipLabel>{s}</ChipLabel>
          </ToggleChip>
        ))}
      </div>
    </div>
  ),
  "selchip-states": (
    <div className="opk-form dsf-pad">
      <div className="opk-chips dsf-chip-st" role="group" aria-label="상태">
        {["기본", "올림", "누름", "초점", "고름"].map((s, i) => (
          <ToggleChip key={s} variant="outlineWeak" size="large" defaultChecked={i === 4}>
            <ChipLabel>{s}</ChipLabel>
          </ToggleChip>
        ))}
        <ToggleChip variant="outlineWeak" size="large" disabled>
          <ChipLabel>사용 안 함</ChipLabel>
        </ToggleChip>
      </div>
      <ForceOn
        items={[
          { sel: chipN(2), cls: "ds-hover", attr: ["data-hover"] },
          { sel: chipN(3), cls: "ds-hover ds-active", attr: ["data-hover", "data-active"] },
          { sel: chipN(4), cls: "ds-focus", attr: ["data-focus-visible", "data-focus"] },
        ]}
      />
    </div>
  ),

  /* ── 날짜 고르기 ── */
  "date-anatomy": (
    <div className="dsf-anat dsf-date-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-date-anat .ct-lb", at: "l" },
          { n: 2, sel: ".dsf-date-anat .seed-date-picker__header", at: "l" },
          { n: 3, sel: ".dsf-date-anat .seed-date-picker__navigation", at: "t" },
          { n: 4, sel: ".dsf-date-anat .seed-date-picker__weekdayRow", at: "l" },
          { n: 5, sel: ".dsf-date-anat .seed-date-picker__weekRow", at: "l" },
        ]}
      >
        <DateDemo pick />
      </FrameMarkers>
    </div>
  ),
  "date-states": (
    <div className="dsf-col dsf-pad">
      <Label>아무 날도 고르지 않음</Label>
      <DateDemo />
    </div>
  ),

  /* ── 파일 첨부 ── */
  "attach-anatomy": (
    <form className="opk-form dsf-col dsf-anat dsf-attach-anat" noValidate>
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-attach-anat .seed-field-label__root, .dsf-attach-anat label", at: "l" },
          { n: 2, sel: ".dsf-attach-anat .seed-attachment-input-trigger__root, .dsf-attach-anat [class*='attachment-input-trigger']", at: "l" },
          { n: 3, sel: ".dsf-attach-anat .seed-field__description, .dsf-attach-anat [class*='description']", at: "r" },
        ]}
      >
        <AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
          <AttachmentInput />
        </AttachmentField>
      </FrameMarkers>
    </form>
  ),
  "attach-kinds": (
    <form className="opk-form dsf-col dsf-pad dsf-attach-two" noValidate>
      <AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
        <AttachmentInput />
      </AttachmentField>
      <AttachmentField name="plan" label="도면 / 자료" description="PDF, 이미지, DWG, DXF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  ),

  /* ── 옆 패널 ── */
  "panel-anatomy": (
    <div className="dsf-panel-wrap">
      <FrameMarkers
        items={[
          { n: 1, sel: ".opk-czp :is(.seed-side-panel__title, .seed-bottom-sheet__title)", at: "l" },
          { n: 2, sel: ".opk-czp :is(.seed-side-panel__closeButton, .seed-bottom-sheet__closeButton)", at: "l" },
          { n: 3, sel: ".opk-czp .cz-sum", at: "l" },
          { n: 4, sel: ".opk-czp .cz-group", at: "l" },
          { n: 5, sel: ":is(.seed-side-panel__backdrop, .seed-bottom-sheet__backdrop)", at: "c" },
        ]}
      >
        <PanelDemo design={d0} methodName={getMethod(d0.method)?.name ?? ""} />
      </FrameMarkers>
    </div>
  ),

  /* ── 푸터 ── */
  "footer-anatomy": (
    <div className="dsf-footer">
      <FrameMarkers
        items={[
          { n: 1, sel: ".gf-brand img", at: "t" },
          { n: 2, sel: ".gf-fam", at: "b" },
          { n: 3, sel: ".gf-row:first-child .gf-g", at: "t" },
          { n: 4, sel: ".gf-row:first-child ul li:first-child", at: "t" },
          { n: 5, sel: ".gf-info span:first-child", at: "t" },
          { n: 6, sel: ".gf-legal a:first-child", at: "t" },
        ]}
      >
        <GFooter />
      </FrameMarkers>
    </div>
  ),

  /* 11-26 속성 미리보기 — 번호 없이 */
  footer: (
    <div className="dsf-footer">
      <GFooter />
    </div>
  ),

  /* ── 드롭다운 ── */
  "dd-anatomy": (
    <div className="dsf-anat dsf-dd-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-dd-anat .dsf-dd-row > span", at: "l" },
          { n: 2, sel: ".dsf-dd-anat .opk-dd-btn", at: "l" },
          { n: 3, sel: ".dsf-dd-anat .opk-dd-v", at: "b" },
          { n: 4, sel: ".dsf-dd-anat .opk-dd-btn svg", at: "t" },
          { n: 5, sel: ".dsf-dd-anat .dsf-dd-row > em", at: "r" },
        ]}
      >
        <DropdownDemo />
      </FrameMarkers>
    </div>
  ),
  "dd-open": (
    <div className="dsf-pad dsf-dd-openwrap">
      <DropdownDemo open />
    </div>
  ),
  /* ── 옆 패널 — 맞춤 옵션 3D 문(11-24) ── */
  "door3d-variants": (
    <div className="dsf-door3d">
      {[
        { frame: "블랙", glass: "플루트(물결) 유리", handle: "일자 손잡이", pattern: "격자 간살", smart: [] },
        { frame: "다크 브라운", glass: "브론즈 유리", handle: "매립 손잡이", pattern: "가로 간살 2개", smart: [] },
        { frame: "샌드 베이지", glass: "샤틴(불투명) 유리", handle: "손잡이 없음", pattern: "세로 간살 3개", smart: [] },
      ].map((v) => (
        <DoorPreview3D key={v.frame} {...v} />
      ))}
    </div>
  ),
};
