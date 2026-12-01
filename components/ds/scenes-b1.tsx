import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";
import { TextField, TextFieldInput } from "seed-design/ui/text-field";
import { Checkbox } from "seed-design/ui/checkbox";
import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";
import FrameMarkers from "./FrameMarkers";
import ForceOn from "./ForceOn";

/**
 * 부품 상세 1묶음(칩 탭 · 탭 · 입력칸 · 체크박스 · 선택칸) 미리보기 장면 — 사이트와 같은 SEED 부품 · 같은 className.
 * 상태 고정은 ForceOn(SEED data-hover / data-active / data-focus-visible …), 구조 번호는 FrameMarkers
 */
const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;
const METHODS = ["퍼펙트 슬라이딩 도어", "2연동 슬라이딩 도어", "포켓도어", "여닫이도어"];
const chipT = (n: number) => `.dsf-chip-states .seed-chip-tabs__trigger:nth-child(${n})`;
const cb = (n: number) => `.dsf-cb-states > :nth-child(${n})`;

export const SCENES_B1: Record<string, React.ReactNode> = {
  /* ── 칩 탭 ── */
  "chip-anatomy": (
    <div className="dsf-row dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-chip-tabs__list", at: "l" },
          { n: 2, sel: ".seed-chip-tabs__trigger:nth-child(1)", at: "t" },
          { n: 3, sel: ".seed-chip-tabs__trigger[data-selected]", at: "t" },
        ]}
      >
        <ChipTabsRoot className="dl-chiptabs" defaultValue="거실" variant="neutralSolid" size="medium">
          <ChipTabsList aria-label="공간">
            {["전체", "거실", "드레스룸", "현관"].map((s) => (
              <ChipTabsTrigger key={s} value={s}>
                {s}
              </ChipTabsTrigger>
            ))}
          </ChipTabsList>
        </ChipTabsRoot>
      </FrameMarkers>
    </div>
  ),
  "chip-states": (
    <div className="dsf-row dsf-pad dsf-chip-states">
      <ChipTabsRoot className="dl-chiptabs" defaultValue="고름" variant="neutralSolid" size="medium">
        <ChipTabsList aria-label="상태">
          {["기본", "올림", "누름", "초점", "고름"].map((s) => (
            <ChipTabsTrigger key={s} value={s}>
              {s}
            </ChipTabsTrigger>
          ))}
          <ChipTabsTrigger value="off" disabled>
            사용 안 함
          </ChipTabsTrigger>
        </ChipTabsList>
      </ChipTabsRoot>
      <ForceOn
        items={[
          { sel: chipT(2), cls: "ds-hover", attr: ["data-hover"] },
          { sel: chipT(3), cls: "ds-hover ds-active", attr: ["data-hover", "data-active"] },
          { sel: chipT(4), cls: "ds-focus", attr: ["data-focus-visible"] },
        ]}
      />
    </div>
  ),

  /* ── 탭 ── */
  "tabs-anatomy": (
    <div className="dsf-row dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-tabs__trigger[data-selected]", at: "l" },
          { n: 2, sel: ".seed-tabs__trigger[data-selected] small", at: "tr" },
          { n: 3, sel: ".seed-tabs__trigger[data-selected]", at: "b" },
          { n: 4, sel: ".seed-tabs__trigger:not([data-selected])", at: "t" },
        ]}
      >
        <TabsRoot className="dl-tabs-seed" defaultValue="methods">
          <TabsList aria-label="보기">
            <TabsTrigger value="methods">
              여는 방식 <small>8</small>
            </TabsTrigger>
            <TabsTrigger value="designs">
              디자인 <small>32</small>
            </TabsTrigger>
          </TabsList>
        </TabsRoot>
      </FrameMarkers>
    </div>
  ),
  "tabs-states": (
    <div className="dsf-row dsf-pad dsf-tab-states">
      <TabsRoot className="dl-tabs-seed" defaultValue="a">
        <TabsList aria-label="상태">
          <TabsTrigger value="a">고름</TabsTrigger>
          <TabsTrigger value="b">기본</TabsTrigger>
          <TabsTrigger value="c">누름</TabsTrigger>
          <TabsTrigger value="d">초점</TabsTrigger>
        </TabsList>
      </TabsRoot>
      <ForceOn
        items={[
          { sel: ".dsf-tab-states .seed-tabs__trigger:nth-child(3)", cls: "ds-active", attr: ["data-active"] },
          { sel: ".dsf-tab-states .seed-tabs__trigger:nth-child(4)", cls: "ds-focus", attr: ["data-focus-visible"] },
        ]}
      />
    </div>
  ),

  /* ── 입력칸 ── */
  "tf-anatomy": (
    <form className="opk-form dsf-col dsf-anat" noValidate>
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-field-label__root", at: "l" },
          { n: 2, sel: ".seed-field-label__indicatorIcon", at: "r" },
          { n: 3, sel: ".seed-text-input__root", at: "l" },
          { n: 4, sel: ".seed-text-input__value", at: "c" },
          { n: 5, sel: ".seed-field__description", at: "r" },
        ]}
      >
        <TextField label="휴대폰 번호" description="일정 안내를 문자로 보내 드려요" showRequiredIndicator name="phone">
          <TextFieldInput type="tel" placeholder="예) 010-1234-5678" />
        </TextField>
      </FrameMarkers>
    </form>
  ),
  "tf-states": (
    <form className="opk-form dsf-col dsf-tf-states" noValidate>
      <TextField label="기본" name="a">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <TextField label="초점(입력 중)" name="b">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <TextField label="입력됨" name="c" defaultValue="홍길동">
        <TextFieldInput />
      </TextField>
      <TextField label="오류" name="d" invalid errorMessage="이름을 적어 주세요.">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <TextField label="사용 안 함" name="e" disabled>
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <ForceOn items={[{ sel: ".dsf-tf-states > :nth-child(2) .seed-text-input__root", cls: "ds-focus", attr: ["data-focus"] }]} />
    </form>
  ),

  /* ── 체크박스 ── */
  "cb-anatomy": (
    <form className="opk-form dsf-col dsf-anat" noValidate>
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-checkbox__root", at: "l" },
          { n: 2, sel: ".seed-checkmark__root", at: "t" },
          { n: 3, sel: ".seed-checkbox__label", at: "r" },
        ]}
      >
        <Checkbox label="개인정보 수집과 이용에 동의해요 (필수)" tone="brand" size="large" defaultChecked />
      </FrameMarkers>
    </form>
  ),
  "cb-states": (
    <form className="opk-form dsf-col dsf-cb-states" noValidate>
      <Checkbox label="기본" tone="brand" size="large" />
      <Checkbox label="올림" tone="brand" size="large" />
      <Checkbox label="초점" tone="brand" size="large" />
      <Checkbox label="고름" tone="brand" size="large" defaultChecked />
      <Checkbox label="고름 + 올림" tone="brand" size="large" defaultChecked />
      <Checkbox label="오류 (필수 동의 안 함)" tone="brand" size="large" invalid />
      <Checkbox label="사용 안 함" tone="brand" size="large" disabled />
      <ForceOn
        items={[
          { sel: `${cb(2)} .seed-checkmark__root`, cls: "ds-hover", attr: ["data-hover"] },
          { sel: `${cb(3)} .seed-checkmark__root`, cls: "ds-focus", attr: ["data-focus-visible"] },
          { sel: `${cb(5)} .seed-checkmark__root`, cls: "ds-hover", attr: ["data-hover"] },
        ]}
      />
    </form>
  ),

  /* ── 선택칸 ── */
  "select-anatomy": (
    <form className="opk-form dsf-col dsf-anat" noValidate>
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-field-label__root", at: "l" },
          { n: 2, sel: ".seed-select-trigger__root", at: "l" },
          { n: 3, sel: ".seed-select-trigger__placeholder", at: "c" },
          { n: 4, sel: ".seed-select-trigger__suffixIcon", at: "r" },
        ]}
      >
        <SelectRoot name="method" label="관심 있는 문 방식">
          <SelectTrigger placeholder="아직 모르겠어요" />
          <SelectContent>
            <SelectGroup>
              {METHODS.map((m) => (
                <SelectItem key={m} value={m} label={m} />
              ))}
            </SelectGroup>
          </SelectContent>
        </SelectRoot>
      </FrameMarkers>
    </form>
  ),
  "select-states": (
    <form className="opk-form dsf-col dsf-sel-states" noValidate>
      {[
        ["기본", {}],
        ["올림", {}],
        ["초점", {}],
        ["고름", { defaultValue: ["포켓도어"] }],
        ["사용 안 함", { disabled: true }],
      ].map(([k, extra]) => (
        <SelectRoot key={k as string} name={`s-${k}`} label={k as string} {...(extra as object)}>
          <SelectTrigger placeholder="아직 모르겠어요" />
          <SelectContent>
            <SelectGroup>
              {METHODS.map((m) => (
                <SelectItem key={m} value={m} label={m} />
              ))}
            </SelectGroup>
          </SelectContent>
        </SelectRoot>
      ))}
      <ForceOn
        items={[
          { sel: ".dsf-sel-states > :nth-child(2) .seed-select-trigger__root", cls: "ds-hover", attr: ["data-hover"] },
          { sel: ".dsf-sel-states > :nth-child(3) .seed-select-trigger__root", cls: "ds-focus", attr: ["data-focus-visible"] },
        ]}
      />
    </form>
  ),
};
