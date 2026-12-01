import Btn from "@/components/r/Btn";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";
import { TextField, TextFieldInput } from "seed-design/ui/text-field";
import { Checkbox } from "seed-design/ui/checkbox";
import { SelectRoot, SelectTrigger } from "seed-design/ui/select";
import { Badge } from "seed-design/ui/badge";
import { Callout } from "seed-design/ui/callout";
import GHeader from "@/components/g/GHeader";
import { SubSecHead } from "@/components/site/sub";
import { DayEveToggle } from "@/components/c/DayEve";
import { designs } from "@/content/site";
import { eveningOf } from "@/content/evening";
import { methodGuide } from "@/content/methodGuide";
import { MOTION } from "@/content/motion";
import { thumb } from "@/components/site/thumb";
import ForceOn from "./ForceOn";
import { ChipLabel, RadioChipItem, RadioChipRoot, ToggleChip } from "seed-design/ui/chip";
import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";
import GFooter from "@/components/g/GFooter";
import { getMethod } from "@/content/site";
import { DateDemo, DropdownDemo, PanelDemo } from "./demos-b4";
import { SCENES_B5 } from "./scenes-b5";

/**
 * /ds 컴포넌트 개요의 카드 그림(썸네일) 장면 — 실제 부품을 회색 판 가운데에 놓음.
 * scripts/ds/thumbs.mjs 가 /ds-frame/thumb-<부품> 을 찍어 public/ds/thumbs/<부품>.webp 로 저장
 */
const d0 = designs.filter((d) => d.space === "거실")[0];
const faq = methodGuide["pocket"].faq;
const T = ({ children, wide = false, zoom }: { children: React.ReactNode; wide?: boolean; zoom?: number }) => (
  <div className={`dsf-thumb${wide ? " wide" : ""}`}>
    <div style={zoom ? { zoom } : undefined}>{children}</div>
  </div>
);
const Card = ({ img, title, k, note = "AI 연출 이미지" }: { img: string; title: string; k: string; note?: string }) => (
  <div className="sg-cards dsf-thumb-card">
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" />
      <figcaption className="sg-note">{note}</figcaption>
    </figure>
    <p className="sg-card-k">
      <span>{k}</span>
    </p>
    <h3>{title}</h3>
  </div>
);

export const THUMBS: Record<string, React.ReactNode> = {
  "thumb-button": (
    <T zoom={1.3}>
      <div className="dsf-thumb-col">
        <Btn href="/showroom/consult" look="fill">
          상담 신청
        </Btn>
        <Btn href="/doors">문 방식 보기</Btn>
      </div>
    </T>
  ),
  "thumb-chip-tabs": (
    <T zoom={1.8}>
      <ChipTabsRoot className="dl-chiptabs" defaultValue="거실" variant="neutralSolid" size="medium">
        <ChipTabsList aria-label="공간">
          {["전체", "거실", "드레스룸"].map((s) => (
            <ChipTabsTrigger key={s} value={s}>
              {s}
            </ChipTabsTrigger>
          ))}
        </ChipTabsList>
      </ChipTabsRoot>
    </T>
  ),
  "thumb-tabs": (
    <T zoom={1.8}>
      <TabsRoot className="dl-tabs-seed" defaultValue="m">
        <TabsList aria-label="보기">
          <TabsTrigger value="m">
            여는 방식 <small>8</small>
          </TabsTrigger>
          <TabsTrigger value="d">
            디자인 <small>32</small>
          </TabsTrigger>
        </TabsList>
      </TabsRoot>
    </T>
  ),
  "thumb-header": (
    <T wide>
      <div className="dsf-thumb-header">
        <GHeader />
        <ForceOn items={[{ sel: ".dsf-thumb-header .gh", cls: "drop" }]} />
      </div>
    </T>
  ),
  "thumb-text-field": (
    <T>
      <form className="opk-form dsf-thumb-form">
        <TextField label="휴대폰 번호" showRequiredIndicator name="p">
          <TextFieldInput placeholder="예) 010-1234-5678" />
        </TextField>
      </form>
    </T>
  ),
  "thumb-select": (
    <T>
      <form className="opk-form dsf-thumb-form">
        <SelectRoot name="m" label="관심 있는 문 방식">
          <SelectTrigger placeholder="아직 모르겠어요" />
        </SelectRoot>
      </form>
    </T>
  ),
  "thumb-checkbox": (
    <T>
      <form className="opk-form dsf-thumb-form">
        <Checkbox label="개인정보 수집과 이용에 동의해요" tone="brand" size="large" defaultChecked />
        <Checkbox label="상담 결과를 문자로 받을게요" tone="brand" size="large" />
      </form>
    </T>
  ),
  "thumb-day-eve": (
    <T>
      <div className="dsf-thumb-col">
        <DayEveToggle />
        <div className="dsf-thumb-pair">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(d0.image.src)} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(eveningOf(d0.image.src)!)} alt="" />
        </div>
      </div>
    </T>
  ),
  "thumb-card": (
    <T>
      <Card img={thumb(d0.image.src)} title={d0.name} k="퍼펙트 슬라이딩" />
    </T>
  ),
  "thumb-door-card": (
    <T>
      <Card img={MOTION["perfect-sliding"].poster} title={d0.name} k="퍼펙트 슬라이딩" note="3D 연출 / 퍼펙트 슬라이딩 여는 모습" />
    </T>
  ),
  "thumb-section-head": (
    <T>
      <div className="sg-sec dsf-thumb-head">
        <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
      </div>
    </T>
  ),
  "thumb-stats": (
    <T>
      <div className="dsf-thumb-stat">
        <p className="sg-stat-l">단종 뒤 부품 공급</p>
        <p className="sg-stat-v">
          7<small>년</small>
        </p>
        <p className="sg-stat-s">모델이 바뀌어도 같은 부품을 구할 수 있어요.</p>
      </div>
    </T>
  ),
  "thumb-accordion": (
    <T>
      <section className="px-sec mg-faq dsf-thumb-faq">
        <div>
          {faq.slice(0, 2).map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <i className="px-plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </T>
  ),
  "thumb-badge": (
    <T zoom={2}>
      <div className="dsf-thumb-col">
        <Badge tone="brand" variant="weak">
          상담 무료
        </Badge>
        <Badge tone="neutral" variant="weak">
          오픈 준비 중
        </Badge>
        <span className="sg-note dsf-thumb-note">AI 연출 이미지</span>
      </div>
    </T>
  ),
  "thumb-callout": (
    <T>
      <div className="opk-form dsf-thumb-form">
        <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
      </div>
    </T>
  ),
  "thumb-compare": (
    <T zoom={1.6}>
      <div className="ctray dsf-ctray dsf-thumb-tray" role="region" aria-label="비교함 (보기)">
        <ul className="ctray-items">
          {designs.slice(0, 2).map((d) => (
            <li key={d.method + d.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(d.image.src)} alt="" />
            </li>
          ))}
        </ul>
        <p className="ctray-n">
          <span className="ctray-c">
            <b>2</b> / 3
          </span>
        </p>
        <a href="/doors/compare" className="ctray-go">
          2개 비교하기
        </a>
      </div>
    </T>
  ),
  // ── 4묶음(11-24) ──
  "thumb-chip": (
    <T zoom={1.5}>
      <div className="opk-form dsf-thumb-col">
        <RadioChipRoot className="opk-chips" aria-label="희망 시간대" defaultValue="오후">
          {["오전", "오후", "상관없음"].map((t) => (
            <RadioChipItem key={t} value={t} variant="outlineWeak" size="large">
              <ChipLabel>{t}</ChipLabel>
            </RadioChipItem>
          ))}
        </RadioChipRoot>
        <div className="opk-chips" role="group" aria-label="공간">
          {["현관", "거실", "주방"].map((t, i) => (
            <ToggleChip key={t} variant="outlineWeak" size="large" defaultChecked={i === 1}>
              <ChipLabel>{t}</ChipLabel>
            </ToggleChip>
          ))}
        </div>
      </div>
    </T>
  ),
  "thumb-date-picker": (
    <T>
      <div className="dsf-thumb-date">
        <DateDemo pick />
      </div>
    </T>
  ),
  "thumb-attachment": (
    <T zoom={1.6}>
      <form className="opk-form dsf-thumb-form" noValidate>
        <AttachmentField name="card" label="명함" description="사진 또는 PDF" maxFiles={1} accept={["image/*", ".pdf"]}>
          <AttachmentInput />
        </AttachmentField>
      </form>
    </T>
  ),
  "thumb-side-panel": (
    <div className="dsf-thumb-panel">
      <PanelDemo design={d0} methodName={getMethod(d0.method)?.name ?? ""} />
    </div>
  ),
  "thumb-footer": (
    <T wide>
      <div className="dsf-thumb-footer">
        <GFooter />
      </div>
    </T>
  ),
  "thumb-dropdown": (
    <T zoom={1.25}>
      <div className="dsf-thumb-dd">
        <DropdownDemo open />
      </div>
    </T>
  ),
  // ── 패턴(11-24) ──
  "thumb-step-form": <div className="dsf-thumb-steps">{SCENES_B5["steps-anatomy"]}</div>,
  "thumb-home-slides": <div className="dsf-thumb-slides">{SCENES_B5["slides-anatomy"]}</div>,
};
