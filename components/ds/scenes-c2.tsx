import Link from "next/link";
import { Checkbox } from "seed-design/ui/checkbox";
import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { TextField, TextFieldInput } from "seed-design/ui/text-field";
import { SubCards, SubSecHead } from "@/components/site/sub";
import { DayEveToggle } from "@/components/c/DayEve";
import CardMotion from "@/components/c/CardMotion";
import CompareToggle from "@/components/c/CompareToggle";
import { designs, getMethod, manufacturing, type Design } from "@/content/site";
import { eveningOf } from "@/content/evening";
import { thumb } from "@/components/site/thumb";
import ForceOn from "./ForceOn";
import { DateDemo } from "./demos-b4";
import { AttachFilled, DateNoLimit, DateStates } from "./demos-c2";

/**
 * 11-26 상세 쪽 버튼 기준 맞춤 — 갈래 2 장면(상태 고정 미리보기, 쓰는 법 이렇게 / 하지 않아요 그림)
 * 장면 이름은 <부품>-states, <부품>-do-<낱말>, <부품>-dont-<낱말>
 * 부품: 체크박스, 날짜 고르기, 파일 첨부, 아침 / 저녁, 카드, 3D 열림 카드, 구간 머리, 숫자 카드 — 모두 사이트의 실제 부품 · className
 */
const living = designs.filter((d) => d.space === "거실");
const d0 = living[0];
const d1 = living[1];
const eve0 = eveningOf(d0.image.src)!;
const eve1 = eveningOf(d1.image.src) ?? eve0;
const mName = (d: Design) => getMethod(d.method)?.name;
const badge = (d: Design) => mName(d)?.replace(/\s*도어$/, "");

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

/** SubCards 한 칸과 같은 마크업 — 칸마다 상태를 따로 고정할 수 있게(링크, 사진, AI 연출 표시, 3D 영상, 라벨, 제목, 설명, 비교함 담기) */
function CardLi({ d, cap, motion = false, cmp = true, liStyle, figStyle, cmpOn = false }: { d: Design; cap?: string; motion?: boolean; cmp?: boolean; liStyle?: React.CSSProperties; figStyle?: React.CSSProperties; cmpOn?: boolean }) {
  return (
    <li style={liStyle}>
      <Link href={`/doors/${d.method}/${d.slug}`}>
        <figure style={figStyle}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(d.image.src)} alt="" />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
          {motion && <CardMotion method={d.method} methodName={mName(d)} />}
        </figure>
        <p className="sg-card-k">
          <span>{badge(d)}</span>
          <Arrow />
        </p>
        <h3>{d.name}</h3>
        <p className="sg-card-s">{d.mood}</p>
      </Link>
      {cmp &&
        (cmpOn ? (
          // CompareToggle 의 「담음」 모양과 같은 마크업(비교함 저장소를 건드리지 않게 그대로 그림)
          <button type="button" className="ctg on" aria-pressed="true" aria-label={`${d.name} 비교함에서 빼기`}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
            <span className="ctg-t">담았어요</span>
          </button>
        ) : (
          <CompareToggle id={`${d.method}/${d.slug}`} name={d.name} />
        ))}
      {cap && <p className="dsf-c2-cap">{cap}</p>}
    </li>
  );
}

/** SubStats 한 칸과 같은 마크업 — 세기 전 / 세는 중 같은 순간을 고정해 보이게 */
function StatLi({ label, value, unit, sub, cap }: { label: string; value: string; unit?: string; sub?: string; cap?: string }) {
  return (
    <li>
      <p className="sg-stat-l">{label}</p>
      <p className={`sg-stat-v${/[가-힣]/.test(value) ? " t" : ""}`}>
        {value}
        {unit && <small>{unit}</small>}
      </p>
      {sub && <p className="sg-stat-s">{sub}</p>}
      {cap && <p className="dsf-c2-cap">{cap}</p>}
    </li>
  );
}
const Stats = ({ cls = "", children }: { cls?: string; children: React.ReactNode }) => (
  <section className={`sg-sec sg-stats ${cls}`}>
    <ul className="g4">{children}</ul>
  </section>
);

/** 아침 / 저녁 토글 — DayEveToggle 과 같은 SEED ChipTabs · className, 칸마다 값을 따로 고정 */
const DeTog = ({ v }: { v: "day" | "eve" }) => (
  <ChipTabsRoot className="dl-chiptabs de-toggle" defaultValue={v} variant="neutralSolid" size="medium">
    <ChipTabsList aria-label="사진 시간">
      <ChipTabsTrigger value="day">아침</ChipTabsTrigger>
      <ChipTabsTrigger value="eve">저녁</ChipTabsTrigger>
    </ChipTabsList>
  </ChipTabsRoot>
);

const AGREE = "개인정보 수집과 이용에 동의해요 (필수)";
const AgreeRow = ({ checked = false, label = AGREE }: { checked?: boolean; label?: string }) => (
  <form className="opk-form dsf-c2-pad" noValidate>
    <div className="ct-agree">
      <div className="ct-agree-row">
        <Checkbox label={label} tone="brand" size="large" defaultChecked={checked} />
        <button type="button" className="ct-more" aria-expanded={false}>
          동의 내용 보기
        </button>
      </div>
    </div>
  </form>
);

const cbF = (row: number, fig: number) => `.dsf-c2-cb .dsf-state-row:nth-child(${row}) figure:nth-of-type(${fig}) .seed-checkmark__root`;
const atF = (fig: number) => `.dsf-c2-at figure:nth-of-type(${fig}) .seed-attachment-input-trigger__root`;
const deF = (fig: number) => `.dsf-c2-de .dsf-state-row:first-child figure:nth-of-type(${fig}) .seed-chip-tabs__trigger:nth-child(2)`;

export const SCENES_C2: Record<string, React.ReactNode> = {
  /* ── 체크박스 ── */
  "checkbox-states": (
    <form className="opk-form dsf-states dsf-c2-cb" noValidate>
      {[
        ["안 고름", [["기본", false], ["올림", false], ["초점", false], ["누름", false]]],
        ["고름", [["고름", true], ["고름 + 올림", true], ["고름 + 누름", true]]],
        ["그 밖", [["오류", false], ["사용 안 함", false]]],
      ].map(([k, items], r) => (
        <div key={k as string} className="dsf-state-row">
          <span className="dsf-state-k">{k as string}</span>
          {(items as [string, boolean][]).map(([cap, on]) => (
            <figure key={cap}>
              <Checkbox label="동의해요" tone="brand" size="large" defaultChecked={on} invalid={cap === "오류"} disabled={cap === "사용 안 함"} />
              <figcaption>{r === 2 && cap === "사용 안 함" ? "사용 안 함 (SEED 기본, 사이트에 없음)" : cap}</figcaption>
            </figure>
          ))}
        </div>
      ))}
      <ForceOn
        items={[
          { sel: cbF(1, 2), cls: "ds-hover", attr: ["data-hover"] },
          { sel: cbF(1, 3), cls: "ds-focus", attr: ["data-focus-visible"] },
          { sel: cbF(1, 4), cls: "ds-active", attr: ["data-hover", "data-active"] },
          { sel: cbF(2, 2), cls: "ds-hover", attr: ["data-hover"] },
          { sel: cbF(2, 3), cls: "ds-active", attr: ["data-hover", "data-active"] },
        ]}
      />
    </form>
  ),
  "checkbox-do-empty": <AgreeRow />,
  "checkbox-dont-prechecked": <AgreeRow checked />,
  "checkbox-do-short": (
    <form className="opk-form dsf-c2-pad dsf-c2-narrow" noValidate>
      <Checkbox label={AGREE} tone="brand" size="large" />
    </form>
  ),
  "checkbox-dont-long": (
    <form className="opk-form dsf-c2-pad dsf-c2-narrow" noValidate>
      <Checkbox label="상담 일정 확인과 연락을 위해 이름, 연락처, 지역, 희망 일정을 받고 상담이 끝난 날부터 1년 동안 보관하는 것에 동의해요 (필수)" tone="brand" size="large" />
    </form>
  ),

  /* ── 날짜 고르기 ── */
  "date-picker-states": (
    <div className="dsf-anat dsf-c2-datest">
      <DateStates />
      <ol className="dsf-c2-legend">
        <li>1 지난 날(막힘)</li>
        <li>2 오늘</li>
        <li>3 올림</li>
        <li>4 초점</li>
        <li>5 고름</li>
        <li>6 누름</li>
      </ol>
    </div>
  ),
  "date-picker-do-calendar": (
    <div className="dsf-c2-pad">
      <DateDemo />
    </div>
  ),
  "date-picker-dont-typed": (
    <form className="opk-form dsf-c2-pad" noValidate>
      <TextField label="방문하실 날짜" name="date" description="YYYY-MM-DD 로 적어 주세요" defaultValue="11/27">
        <TextFieldInput />
      </TextField>
    </form>
  ),
  "date-picker-do-block": (
    <div className="dsf-c2-pad">
      <DateDemo />
    </div>
  ),
  "date-picker-dont-open": (
    <div className="dsf-c2-pad">
      <DateNoLimit />
    </div>
  ),

  /* ── 파일 첨부 ── */
  "attachment-states": (
    <div className="dsf-states dsf-c2-at">
      <form className="opk-form dsf-state-row" noValidate>
        {["기본", "올림", "초점", "누름"].map((cap) => (
          <figure key={cap}>
            <AttachmentField name={`card-${cap}`} label="명함" maxFiles={1} accept={["image/*", ".pdf"]}>
              <AttachmentInput />
            </AttachmentField>
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
        <figure>
          <AttachFilled />
          <figcaption>붙임 (1/1)</figcaption>
        </figure>
      </form>
      <ForceOn
        items={[
          { sel: atF(2), cls: "ds-hover", attr: ["data-hover"] },
          { sel: atF(3), cls: "ds-focus", attr: ["data-focus-visible"] },
          { sel: atF(4), cls: "ds-active", attr: ["data-hover", "data-active"] },
        ]}
      />
    </div>
  ),
  "attachment-do-desc": (
    <form className="opk-form dsf-c2-pad" noValidate>
      <AttachmentField name="plan" label="도면 / 자료" description="PDF, 이미지, DWG, DXF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  ),
  "attachment-dont-nodesc": (
    <form className="opk-form dsf-c2-pad" noValidate>
      <AttachmentField name="plan" label="도면 / 자료" maxFiles={1} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  ),
  "attachment-do-split": (
    <form className="opk-form dsf-c2-pad dsf-c2-attach-two" noValidate>
      <AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
        <AttachmentInput />
      </AttachmentField>
      <AttachmentField name="plan" label="도면 / 자료" description="PDF, 이미지, DWG, DXF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  ),
  "attachment-dont-many": (
    <form className="opk-form dsf-c2-pad" noValidate>
      <AttachmentField name="files" label="첨부 파일" description="명함, 도면, 사진을 한꺼번에 올려 주십시오" maxFiles={5} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  ),

  /* ── 아침 / 저녁 ── */
  "day-eve-states": (
    <div className="dsf-states dsf-c2-de">
      <div className="dsf-state-row">
        <span className="dsf-state-k">토글</span>
        {[
          ["아침 고름 (기본)", "day"],
          ["저녁 고름", "eve"],
          ["올림", "day"],
          ["초점", "day"],
          ["누름", "day"],
        ].map(([cap, v]) => (
          <figure key={cap}>
            <DeTog v={v as "day" | "eve"} />
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="dsf-state-row">
        <span className="dsf-state-k">사진</span>
        <figure className="dsf-c2-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(d0.image.src)} alt="" />
          <figcaption>아침 — 낮 사진만</figcaption>
        </figure>
        <figure className="dsf-c2-ph">
          <span className="dsf-c2-ph-stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(d0.image.src)} alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="de-eve on" src={thumb(eve0)} alt="" />
          </span>
          <figcaption>저녁 — 낮 사진 위에 저녁 사진이 겹침</figcaption>
        </figure>
      </div>
      <ForceOn
        items={[
          { sel: deF(3), cls: "ds-hover", attr: ["data-hover"] },
          { sel: deF(4), cls: "ds-focus", attr: ["data-focus-visible"] },
          { sel: deF(5), cls: "ds-active", attr: ["data-hover", "data-active"] },
        ]}
      />
    </div>
  ),
  "day-eve-do-pair": (
    <div className="dsf-c2-pair">
      <figure className="dsf-c2-ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(d0.image.src)} alt="" />
        <figcaption>아침</figcaption>
      </figure>
      <figure className="dsf-c2-ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(eve0)} alt="" />
        <figcaption>저녁 — 같은 문, 조명만</figcaption>
      </figure>
    </div>
  ),
  "day-eve-dont-other": (
    <div className="dsf-c2-pair">
      <figure className="dsf-c2-ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(d0.image.src)} alt="" />
        <figcaption>아침</figcaption>
      </figure>
      <figure className="dsf-c2-ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(eve1)} alt="" />
        <figcaption>저녁 — 다른 문</figcaption>
      </figure>
    </div>
  ),
  "day-eve-do-all": (
    <div className="dsf-c2-cards2">
      <SubCards
        title="거실 디자인"
        items={living.slice(0, 2).map((d) => ({ img: d.image.src, title: d.name, href: `/doors/${d.method}/${d.slug}`, badge: badge(d), motion: d.method, motionName: mName(d) }))}
      />
    </div>
  ),
  "day-eve-dont-mixed": (
    <div className="dsf-c2-cards2">
      <section className="sg-sec">
        <SubSecHead title="다섯 단계" extra={<DayEveToggle />} />
        <ul className="g4 sg-cards">
          {manufacturing.slice(0, 2).map((m, i) => (
            <li key={m.title}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(m.photo)} alt="" />
                <figcaption className="sg-note">AI 연출 이미지</figcaption>
              </figure>
              <p className="sg-card-k">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3>{m.title}</h3>
            </li>
          ))}
        </ul>
      </section>
    </div>
  ),

  /* ── 카드 ── */
  "card-states-all": (
    <section className="sg-sec dsf-c2-cs">
      <ul className="g4 sg-cards">
        <CardLi d={d0} cap="기본" />
        <CardLi d={d0} cap="올림 — 사진 1.05배, 화살표 초록" />
        <CardLi d={d0} cap="초점 — 2px 잉크 테두리" />
        <CardLi d={d0} cap="비교함 담기 초점 — 글이 펼쳐짐" />
        <CardLi d={d0} cap="비교함에 담음" cmpOn />
      </ul>
      <ForceOn
        items={[
          { sel: ".dsf-c2-cs .sg-cards > li:nth-child(2) > a", cls: "ds-hover" },
          { sel: ".dsf-c2-cs .sg-cards > li:nth-child(3) > a", cls: "ds-focus" },
          { sel: ".dsf-c2-cs .sg-cards > li:nth-child(4) .ctg", cls: "ds-focus" },
        ]}
      />
    </section>
  ),
  "card-do-start": (
    <section className="sg-sec dsf-c2-cards2">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} cmp={false} />
        <CardLi d={living[1]} cmp={false} />
      </ul>
    </section>
  ),
  "card-dont-start": (
    <section className="sg-sec dsf-c2-cards2">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} cmp={false} liStyle={{ padding: 0 }} />
        <CardLi d={living[1]} cmp={false} />
      </ul>
    </section>
  ),
  "card-do-ratio": (
    <section className="sg-sec dsf-c2-cards2">
      <ul className="g4 sg-cards">
        <CardLi d={living[2] ?? d0} cmp={false} />
        <CardLi d={living[3] ?? d1} cmp={false} />
      </ul>
    </section>
  ),
  "card-dont-ratio": (
    <section className="sg-sec dsf-c2-cards2">
      <ul className="g4 sg-cards">
        <CardLi d={living[2] ?? d0} cmp={false} />
        <CardLi d={living[3] ?? d1} cmp={false} figStyle={{ aspectRatio: "1 / 1" }} />
      </ul>
    </section>
  ),

  /* ── 3D 열림 카드 ── */
  "door-card-states": (
    <section className="sg-sec dsf-c2-cs dsf-c2-dcs">
      <ul className="g4 sg-cards">
        <CardLi d={d0} motion cmp={false} cap="기본 — 사진만, 영상은 받지 않음" />
        <CardLi d={d0} motion cmp={false} cap="올림 — 3D 영상 재생, 「3D 연출」 표시" />
        <CardLi d={d0} motion cmp={false} cap="초점 — 재생 + 2px 잉크 테두리" />
      </ul>
      <ForceOn
        items={[
          { sel: ".dsf-c2-dcs .sg-cards > li:nth-child(2) figure", cls: "is-motion" },
          { sel: ".dsf-c2-dcs .sg-cards > li:nth-child(2) > a", cls: "ds-hover" },
          { sel: ".dsf-c2-dcs .sg-cards > li:nth-child(3) figure", cls: "is-motion" },
          { sel: ".dsf-c2-dcs .sg-cards > li:nth-child(3) > a", cls: "ds-focus" },
        ]}
      />
    </section>
  ),
  "door-card-do-hover": (
    <section className="sg-sec dsf-c2-cards2 dsf-c2-dc1">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} motion cmp={false} />
        <CardLi d={living[1]} motion cmp={false} />
      </ul>
      <ForceOn
        items={[
          { sel: ".dsf-c2-dc1 .sg-cards > li:nth-child(2) figure", cls: "is-motion" },
          { sel: ".dsf-c2-dc1 .sg-cards > li:nth-child(2) > a", cls: "ds-hover" },
        ]}
      />
    </section>
  ),
  "door-card-dont-auto": (
    <section className="sg-sec dsf-c2-cards2 dsf-c2-dc2">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} motion cmp={false} />
        <CardLi d={living[1]} motion cmp={false} />
      </ul>
      <ForceOn items={[{ sel: ".dsf-c2-dc2 .sg-cards > li figure", cls: "is-motion" }]} />
    </section>
  ),
  "door-card-do-label": (
    <section className="sg-sec dsf-c2-cards2 dsf-c2-dc3">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} motion cmp={false} />
        <CardLi d={living[0]} motion cmp={false} />
      </ul>
      <ForceOn items={[{ sel: ".dsf-c2-dc3 .sg-cards > li:nth-child(2) figure", cls: "is-motion" }]} />
    </section>
  ),
  "door-card-dont-label": (
    <section className="sg-sec dsf-c2-cards2 dsf-c2-dc4">
      <ul className="g4 sg-cards">
        <CardLi d={living[0]} motion cmp={false} />
        <CardLi d={living[0]} motion cmp={false} />
      </ul>
      <ForceOn items={[{ sel: ".dsf-c2-dc4 .sg-cards > li:nth-child(2) figure", cls: "is-motion" }]} />
    </section>
  ),

  /* ── 구간 머리 ── */
  "section-head-states": (
    <div className="dsf-c2-stack">
      <figure>
        <div className="sg-sec dsf-c2-hide">
          {/* GTitle 과 같은 마크업에서 data-rv 만 뺌 — 등장(.in)이 걸리지 않아 「들어오기 전」 모양 그대로 */}
          <div className="g4 sg-sec-head">
            <h2 className="g-tt">
              <span className="ln" style={{ ["--i" as string]: 0 }}>
                <span>이런 점은 미리 보세요</span>
              </span>
            </h2>
            <p className="sg-sec-note">달고 나서 아쉬울 수 있는 점부터 적었어요</p>
          </div>
        </div>
        <figcaption>들어오기 전 — 제목 줄이 칸 아래로 숨어 있음(점선 안이 가려진 칸)</figcaption>
      </figure>
      <figure>
        <div className="sg-sec">
          <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
        </div>
        <figcaption>나타남 (기본) — 1.15초에 걸쳐 제자리로</figcaption>
      </figure>
      <figure className="dsf-c2-sh-hover">
        <div className="sg-sec">
          <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
        </div>
        <figcaption>버튼 올림 — 제목 줄은 그대로, 버튼만 색이 뒤집힘</figcaption>
      </figure>
      <figure className="dsf-c2-sh-focus">
        <div className="sg-sec">
          <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
        </div>
        <figcaption>버튼 초점 — 2px 잉크 테두리</figcaption>
      </figure>
      <ForceOn
        items={[
          { sel: ".dsf-c2-sh-hover .btn2", cls: "ds-hover" },
          { sel: ".dsf-c2-sh-focus .btn2", cls: "ds-focus" },
        ]}
      />
    </div>
  ),
  "section-head-do-note": (
    <div className="sg-sec dsf-c2-shd">
      <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" />
    </div>
  ),
  "section-head-dont-repeat": (
    <div className="sg-sec dsf-c2-shd">
      <SubSecHead title="이런 점은 미리 보세요" note="미리 보면 좋은 점들을 미리 보세요" />
    </div>
  ),
  "section-head-do-korean": (
    <div className="sg-sec dsf-c2-shd">
      <SubSecHead title="부품 구성" note="골조, 유리, 하드웨어, 손잡이를 한 번에 발주합니다" />
    </div>
  ),
  "section-head-dont-english": (
    <div className="sg-sec dsf-c2-shd">
      <SubSecHead title="FOUR PARTS" note="골조, 유리, 하드웨어, 손잡이를 한 번에 발주합니다" />
    </div>
  ),

  /* ── 숫자 카드 ── */
  "stats-states": (
    <Stats cls="dsf-c2-st">
      <StatLi label="단종 뒤 부품 공급" value="0" unit="년" cap="세기 전 — 0" />
      <StatLi label="단종 뒤 부품 공급" value="4" unit="년" cap="세는 중 — 끝에서 느려짐" />
      <StatLi label="단종 뒤 부품 공급" value="7" unit="년" sub="모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." cap="끝 (기본)" />
      <StatLi label="국내외 특허" value="약 1,000" unit="건" cap="글이 섞인 값 — 세지 않음" />
      <StatLi label="쇼룸" value="파주" cap="한글 값 — 작은 굵은 글" />
    </Stats>
  ),
  "stats-do-meaning": (
    <Stats cls="dsf-c2-st2">
      <StatLi label="단종 뒤 부품 공급" value="7" unit="년" sub="모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." />
      <StatLi label="생산 시설" value="50,000" unit="㎡" sub="설계부터 조립까지 한곳에서 해요." />
    </Stats>
  ),
  "stats-dont-number": (
    <Stats cls="dsf-c2-st2">
      <StatLi label="단종 뒤 부품 공급" value="7" unit="년" />
      <StatLi label="생산 시설" value="50,000" unit="㎡" />
    </Stats>
  ),
  "stats-do-fit": (
    <Stats cls="dsf-c2-st2">
      <StatLi label="국내외 특허" value="약 1,000" unit="건" />
      <StatLi label="일하는 사람" value="1,000" unit="명+" />
    </Stats>
  ),
  "stats-dont-overflow": (
    <Stats cls="dsf-c2-st2 dsf-c2-clip">
      <StatLi label="긴 숫자 예" value="1,000,000,000" unit="회" />
      <StatLi label="일하는 사람" value="1,000" unit="명+" />
    </Stats>
  ),
};

