import Link from "next/link";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";
import { TextField, TextFieldInput } from "seed-design/ui/text-field";
import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";
import { ChipLabel, RadioChipItem, RadioChipRoot, ToggleChip } from "seed-design/ui/chip";
import GHeader from "@/components/g/GHeader";
import { SECTIONS } from "@/components/m/sections";
import { liveMethods } from "@/content/site";
import ForceOn, { type Force } from "./ForceOn";
import FrameMarkers from "./FrameMarkers";
import { DdFig, DdPlain, Scaled } from "./demos-c1";

/**
 * 11-26 상세 쪽 버튼 기준 맞춤 — 갈래 1 장면(상태 고정 미리보기, 쓰는 법 이렇게 / 하지 않아요 그림)
 * 장면 이름은 <부품>-states, <부품>-do-<낱말>, <부품>-dont-<낱말>
 * (탭, 선택칸, 선택 칩은 예전 장면 이름 tabs-states / select-states / chip-states 가 이미 있어 -state-grid 로)
 * 상태 고정: 사이트 CSS 를 복제한 .ds-hover / .ds-focus / .ds-active, SEED data 속성(ForceOn)
 */

/** 상태 한 줄 — 칸마다 그림 + 이름(figcaption). 버튼 상태 장면과 같은 틀 */
function Row({ k, items, className = "" }: { k?: string; items: [string, React.ReactNode][]; className?: string }) {
  return (
    <div className={`dsf-state-row ${className}`}>
      {k && <span className="dsf-state-k">{k}</span>}
      {items.map(([c, n]) => (
        <figure key={c}>
          {n}
          <figcaption>{c}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── 칩 탭 ── */
function CT({ tag, sel = false, off = false, label = "거실" }: { tag?: string; sel?: boolean; off?: boolean; label?: string }) {
  return (
    <ChipTabsRoot className={`dl-chiptabs ${tag ?? ""}`} defaultValue={sel ? "v" : "none"} variant="neutralSolid" size="medium">
      <ChipTabsList aria-label="공간">
        <ChipTabsTrigger value="v" disabled={off}>
          {label}
        </ChipTabsTrigger>
      </ChipTabsList>
    </ChipTabsRoot>
  );
}
const ctF = (tag: string, cls: string, attr: string[]): Force => ({ sel: `.${tag} .seed-chip-tabs__trigger`, cls, attr });
function ChipRow({ items, value, tag, aria = "공간" }: { items: string[]; value: string; tag?: string; aria?: string }) {
  return (
    <ChipTabsRoot className={`dl-chiptabs ${tag ?? ""}`} defaultValue={value} variant="neutralSolid" size="medium">
      <ChipTabsList aria-label={aria}>
        {items.map((s) => (
          <ChipTabsTrigger key={s} value={s}>
            {s}
          </ChipTabsTrigger>
        ))}
      </ChipTabsList>
    </ChipTabsRoot>
  );
}

/* ── 탭 ── */
function TB({ tag, sel = true, off = false }: { tag?: string; sel?: boolean; off?: boolean }) {
  return (
    <TabsRoot className={`dl-tabs-seed ${tag ?? ""}`} defaultValue={sel ? "v" : "none"}>
      <TabsList aria-label="보기">
        <TabsTrigger value="v" disabled={off}>
          여는 방식 <small>8</small>
        </TabsTrigger>
      </TabsList>
    </TabsRoot>
  );
}
function TabRow({ items, tag }: { items: [string, number?][]; tag?: string }) {
  return (
    <TabsRoot className={`dl-tabs-seed ${tag ?? ""}`} defaultValue={items[0][0]}>
      <TabsList aria-label="보기">
        {items.map(([t, n]) => (
          <TabsTrigger key={t} value={t}>
            {t} {n !== undefined && <small>{n}</small>}
          </TabsTrigger>
        ))}
      </TabsList>
    </TabsRoot>
  );
}

/* ── 선택칸 ── */
const METHODS = liveMethods.map((m) => m.name); // 상담 신청과 같은 목록(준비 중 방식 뺌)
function Sel({ tag, label = "관심 있는 문 방식", items = METHODS, placeholder = "아직 모르겠어요", extra = {} }: { tag?: string; label?: string; items?: string[]; placeholder?: string; extra?: object }) {
  return (
    <div className={tag}>
      <SelectRoot name={`s-${tag ?? label}`} label={label} {...extra}>
        <SelectTrigger placeholder={placeholder} />
        <SelectContent>
          <SelectGroup>
            {items.map((m) => (
              <SelectItem key={m} value={m} label={m} />
            ))}
          </SelectGroup>
        </SelectContent>
      </SelectRoot>
    </div>
  );
}

/* ── 선택 칩 ── */
function CH({ tag, on = false, off = false, label = "거실" }: { tag?: string; on?: boolean; off?: boolean; label?: string }) {
  return (
    <div className={`opk-chips ${tag ?? ""}`}>
      <ToggleChip variant="outlineWeak" size="large" defaultChecked={on} disabled={off}>
        <ChipLabel>{label}</ChipLabel>
      </ToggleChip>
    </div>
  );
}
const chF = (tag: string, cls: string, attr: string[]): Force => ({ sel: `.${tag} .seed-chip__root`, cls, attr });
function Radio({ items, value, aria }: { items: string[]; value: string; aria: string }) {
  return (
    <div className="opk-form dsf-c1-pad">
      <p className="ct-lb">{aria}</p>
      <RadioChipRoot className="opk-chips" aria-label={aria} defaultValue={value}>
        {items.map((t) => (
          <RadioChipItem key={t} value={t} variant="outlineWeak" size="large">
            <ChipLabel>{t}</ChipLabel>
          </RadioChipItem>
        ))}
      </RadioChipRoot>
    </div>
  );
}

/* ── 헤더 / 푸터 ── */
const brand = SECTIONS.find((s) => s.key === "brand")!;
function MenuGroup({ long = false }: { long?: boolean }) {
  const [head, ...rest] = brand.children;
  const name = (l: string) => (long ? `${l} 페이지에서 자세히 알아보기` : l);
  return (
    <div className="gh-panel dsf-c1-panel">
      <div className="gh-panel-g">
        <Link href={brand.href} className="gh-panel-t">
          {brand.label}
        </Link>
        <div className="gh-pm">
          <Link href={head.href} className="gh-pm-all">
            {name(head.label)} <i aria-hidden="true">→</i>
          </Link>
          <div className="gh-pm-g">
            <ul>
              {rest.map((c) => (
                <li key={c.href + c.label}>
                  <Link href={c.href}>{name(c.label)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);
function Legal({ plain = false }: { plain?: boolean }) {
  return (
    <footer className={`gf dsf-c1-gf${plain ? " dsf-c1-plain" : ""}`}>
      <p className="gf-legal">
        {plain ? (
          <>
            <Link href="/brand/care">끝까지 책임</Link>
            <Link href="/enterprise/resources">자료실</Link>
            <Link href="/privacy">개인정보처리방침</Link>
          </>
        ) : (
          <>
            <Link href="/privacy">개인정보처리방침</Link>
            <Link href="/brand/care">끝까지 책임</Link>
            <Link href="/enterprise/resources">자료실</Link>
          </>
        )}
      </p>
    </footer>
  );
}
function MapRow({ other = false }: { other?: boolean }) {
  const kids = other ? [{ label: "회사 소개", href: "/brand" }, { label: "연혁", href: "/brand" }, { label: "인증과 수상", href: "/brand" }] : brand.children;
  return (
    <footer className="gf dsf-c1-gf">
      <nav className="gf-map" aria-label="사이트 지도">
        <div className="gf-row">
          <Link href={brand.href} className="gf-g">
            {brand.label}
          </Link>
          <ul>
            {kids.map((c) => (
              <li key={c.href + c.label}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </footer>
  );
}

export const SCENES_C1: Record<string, React.ReactNode> = {
  /* ── 칩 탭 ── */
  "chip-tabs-states": (
    <div className="dsf-states dsf-c1-st">
      <Row
        items={[
          ["기본", <CT key="a" />],
          ["올림", <CT key="b" tag="dsf-c1-cth" />],
          ["누름", <CT key="c" tag="dsf-c1-cta" />],
          ["초점", <CT key="d" tag="dsf-c1-ctf" />],
          ["고름", <CT key="e" sel />],
          ["고름 + 올림", <CT key="f" sel tag="dsf-c1-ctsh" />],
          ["사용 안 함", <CT key="g" off />],
        ]}
      />
      <ForceOn
        items={[
          ctF("dsf-c1-cth", "ds-hover", ["data-hover"]),
          ctF("dsf-c1-cta", "ds-hover ds-active", ["data-hover", "data-active"]),
          ctF("dsf-c1-ctf", "ds-focus", ["data-focus-visible"]),
          ctF("dsf-c1-ctsh", "ds-hover", ["data-hover"]),
        ]}
      />
    </div>
  ),
  "chip-tabs-do-one": (
    <div className="dsf-c1-pad">
      <ChipRow items={["전체", "거실", "드레스룸", "현관"]} value="거실" />
    </div>
  ),
  "chip-tabs-dont-multi": (
    <div className="dsf-c1-pad">
      <ChipRow items={["전체", "거실", "드레스룸", "현관"]} value="거실" tag="dsf-c1-multi" />
      <ForceOn items={[{ sel: ".dsf-c1-multi .seed-chip-tabs__trigger:nth-child(4)", attr: ["data-selected"] }]} />
    </div>
  ),
  "chip-tabs-do-short": (
    <div className="dsf-c1-pad">
      <ChipRow items={["전체", "포켓", "슬라이딩", "여닫이"]} value="전체" aria="여는 방식" />
    </div>
  ),
  "chip-tabs-dont-long": (
    <div className="dsf-c1-pad">
      <ChipRow items={["전체 문 보기 (32)", "포켓도어로 보기 (4)", "슬라이딩 도어로 보기 (8)", "여닫이도어로 보기 (4)"]} value="전체 문 보기 (32)" aria="여는 방식" />
    </div>
  ),

  /* ── 탭 ── */
  "tabs-state-grid": (
    <div className="dsf-states dsf-c1-st">
      <Row
        items={[
          ["고름", <TB key="a" />],
          ["기본", <TB key="b" sel={false} />],
          ["올림", <TB key="c" sel={false} tag="dsf-c1-tbh" />],
          ["누름", <TB key="d" sel={false} tag="dsf-c1-tba" />],
          ["초점", <TB key="e" tag="dsf-c1-tbf" />],
          ["사용 안 함", <TB key="f" sel={false} off />],
        ]}
      />
      <ForceOn
        items={[
          { sel: ".dsf-c1-tbh .seed-tabs__trigger", cls: "ds-hover", attr: ["data-hover"] },
          { sel: ".dsf-c1-tba .seed-tabs__trigger", cls: "ds-active", attr: ["data-active"] },
          { sel: ".dsf-c1-tbf .seed-tabs__trigger", cls: "ds-focus", attr: ["data-focus-visible"] },
        ]}
      />
    </div>
  ),
  "tabs-do-view": (
    <div className="dsf-c1-pad">
      <TabRow items={[["여는 방식", 8], ["디자인", 32]]} />
    </div>
  ),
  "tabs-dont-nav": (
    <div className="dsf-c1-pad">
      <TabRow items={[["도어"], ["브랜드"], ["쇼룸"], ["엔터프라이즈"]]} />
    </div>
  ),
  "tabs-dont-many": (
    <div className="dsf-c1-pad">
      <TabRow items={[["여는 방식", 8], ["디자인", 32], ["공간", 6], ["느낌", 5], ["색", 7], ["가격대", 4]]} />
    </div>
  ),

  /* ── 헤더와 메뉴 ── */
  "header-states": (
    <div className="dsf-header dsf-header-anat dsf-c1-hd">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-c1-hd .gh-col:nth-child(1) .gh-g", at: "b" },
          { n: 2, sel: ".dsf-c1-hd .gh-col:nth-child(2) .gh-g", at: "b" },
          { n: 3, sel: ".dsf-c1-hd .gh-col:nth-child(3) .gh-g", at: "b" },
          { n: 4, sel: ".dsf-c1-hd .gh-col:nth-child(4) .gh-g", at: "b" },
          { n: 5, sel: ".dsf-c1-hd .gh-cta", at: "b" },
        ]}
      >
        <GHeader />
      </FrameMarkers>
      <ol className="dsf-c1-legend">
        <li>1 도어 — 기본</li>
        <li>2 브랜드 — 올림: 이름 아래 1px 밑줄이 왼쪽부터 0.35초에 그어짐</li>
        <li>3 쇼룸 — 지금 갈래: 이름 왼쪽 6px 초록 네모(그 갈래 페이지에 있을 때)</li>
        <li>4 엔터프라이즈 — 초점: 2px 잉크 테두리, 3px 띄움(키보드)</li>
        <li>5 상담 신청 — 올림: 초록 → 잉크 바탕 흰 글(0.3초), 화살표가 오른쪽 위로 3px</li>
      </ol>
      <ForceOn
        items={[
          { sel: ".dsf-c1-hd .gh-col:nth-child(2)", cls: "ds-hover" },
          { sel: ".dsf-c1-hd .gh-col:nth-child(3) .gh-g", attr: ["aria-current"] },
          { sel: ".dsf-c1-hd .gh-col:nth-child(4) .gh-g", cls: "ds-focus" },
          { sel: ".dsf-c1-hd .gh-cta", cls: "ds-hover" },
        ]}
      />
    </div>
  ),
  "header-do-names": <MenuGroup />,
  "header-dont-names": <MenuGroup long />,
  "header-do-fit": <Scaled src="/ds-frame/header" h={460} />,
  "header-dont-fit": <Scaled src="/ds-frame/header-x-short" h={460} />,
  /* header-dont-fit 안쪽 장면(1280 폭으로 그림) — 띠 높이를 일부러 줄여 넘친 모습 */
  "header-x-short": (
    <div className="dsf-header dsf-header-drop dsf-c1-short">
      <GHeader />
      <ForceOn items={[{ sel: ".dsf-c1-short .gh", cls: "drop" }]} />
    </div>
  ),

  /* ── 푸터 ── */
  "footer-states": (
    <footer className="gf dsf-c1-gf dsf-c1-gfst">
      <div className="dsf-states dsf-c1-st">
        <Row
          k="파트너 문의"
          items={[
            ["기본", <a key="a" href="#p" className="gf-fam">PARTNER CONTACT <Arrow /></a>],
            ["올림", <a key="b" href="#p" className="gf-fam ds-hover">PARTNER CONTACT <Arrow /></a>],
            ["초점", <a key="c" href="#p" className="gf-fam ds-focus">PARTNER CONTACT <Arrow /></a>],
          ]}
        />
        <div className="gf-row dsf-c1-gfrow">
          <Row
            k="하위 링크"
            items={[
              ["기본", <ul key="a"><li><a href="#l">OPK 이야기</a></li></ul>],
              ["올림", <ul key="b"><li><a href="#l" className="ds-hover">OPK 이야기</a></li></ul>],
              ["초점", <ul key="c"><li><a href="#l" className="ds-focus">OPK 이야기</a></li></ul>],
            ]}
          />
        </div>
        <Row
          k="약관"
          items={[
            ["개인정보처리방침", <p key="a" className="gf-legal"><a href="#v">개인정보처리방침</a></p>],
            ["다른 약관 링크", <p key="c" className="gf-legal"><span /><a href="#v">끝까지 책임</a></p>],
          ]}
        />
      </div>
    </footer>
  ),
  "footer-do-privacy": <Legal />,
  "footer-dont-privacy": <Legal plain />,
  "footer-do-same": <MapRow />,
  "footer-dont-same": <MapRow other />,

  /* ── 입력칸 ── */
  "text-field-states": (
    <div className="opk-form dsf-states dsf-c1-st dsf-c1-tf">
      <Row
        items={[
          ["기본", <TextField key="a" label="이름" name="a"><TextFieldInput placeholder="예) 홍길동" /></TextField>],
          ["올림", <TextField key="b" label="이름" name="b"><TextFieldInput placeholder="예) 홍길동" /></TextField>],
          ["초점(입력 중)", <TextField key="c" label="이름" name="c"><TextFieldInput placeholder="예) 홍길동" /></TextField>],
          ["입력됨", <TextField key="d" label="이름" name="d" defaultValue="홍길동"><TextFieldInput /></TextField>],
          ["오류", <TextField key="e" label="이름" name="e" invalid errorMessage="이름을 적어 주세요."><TextFieldInput placeholder="예) 홍길동" /></TextField>],
          ["사용 안 함", <TextField key="f" label="이름" name="f" disabled><TextFieldInput placeholder="예) 홍길동" /></TextField>],
        ]}
      />
      <ForceOn
        items={[
          { sel: ".dsf-c1-tf figure:nth-child(2) .seed-text-input__root", cls: "ds-hover", attr: ["data-hover"] },
          { sel: ".dsf-c1-tf figure:nth-child(3) .seed-text-input__root", cls: "ds-focus", attr: ["data-focus"] },
        ]}
      />
    </div>
  ),
  "text-field-do-example": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <TextField label="휴대폰 번호" showRequiredIndicator name="p1">
        <TextFieldInput type="tel" placeholder="예) 010-1234-5678" />
      </TextField>
    </div>
  ),
  "text-field-dont-example": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <TextField name="p2">
        <TextFieldInput type="tel" aria-label="휴대폰 번호" placeholder="휴대폰 번호를 입력하세요" />
      </TextField>
    </div>
  ),
  "text-field-do-error": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <TextField label="휴대폰 번호" name="p3" defaultValue="010-1234" invalid errorMessage="휴대폰 번호를 다시 확인해 주세요. 예) 010-1234-5678">
        <TextFieldInput type="tel" />
      </TextField>
    </div>
  ),
  "text-field-dont-error": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <TextField label="휴대폰 번호" name="p4" defaultValue="010-1234" invalid errorMessage="잘못 입력하셨습니다.">
        <TextFieldInput type="tel" />
      </TextField>
    </div>
  ),

  /* ── 선택칸 ── */
  "select-state-grid": (
    <div className="opk-form dsf-states dsf-c1-st dsf-c1-sel">
      <Row
        items={[
          ["기본", <Sel key="a" />],
          ["올림", <Sel key="b" tag="dsf-c1-sh" />],
          ["초점", <Sel key="c" tag="dsf-c1-sf" />],
          ["열림", <Sel key="d" tag="dsf-c1-so" />],
          ["고름", <Sel key="e" extra={{ defaultValue: ["포켓도어"] }} />],
          ["사용 안 함", <Sel key="f" extra={{ disabled: true }} />],
        ]}
      />
      <ForceOn
        items={[
          { sel: ".dsf-c1-sh .seed-select-trigger__root", cls: "ds-hover", attr: ["data-hover"] },
          { sel: ".dsf-c1-sf .seed-select-trigger__root", attr: ["data-focus-visible"] },
          { sel: ".dsf-c1-so :is(.seed-select-trigger__root, .seed-select-trigger__suffixIcon)", attr: ["data-open"] },
        ]}
      />
    </div>
  ),
  "select-do-many": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <Sel extra={{ defaultOpen: true }} />
    </div>
  ),
  "select-dont-few": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <Sel label="희망 시간대" items={["오전", "오후", "상관없음"]} placeholder="골라 주세요" extra={{ defaultOpen: true }} />
    </div>
  ),
  "select-do-unknown": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <Sel />
    </div>
  ),
  "select-dont-required": (
    <div className="opk-form dsf-c1-pad dsf-c1-w">
      <Sel placeholder="선택하세요" extra={{ showRequiredIndicator: true, invalid: true, errorMessage: "문 방식을 골라 주세요." }} />
    </div>
  ),

  /* ── 드롭다운 ── */
  "dropdown-states": (
    <div className="dsf-states dsf-c1-st dsf-c1-dd">
      <Row
        items={[
          ["기본", <DdFig key="a" />],
          ["올림", <div key="b" className="dsf-c1-ddh"><DdFig /></div>],
          ["초점(키보드)", <div key="c" className="dsf-c1-ddk"><DdFig /></div>],
        ]}
      />
      <Row
        className="dsf-c1-ddopen"
        items={[
          ["열림 — 고른 값 굵게 + 초록 체크", <DdFig key="d" open />],
          ["항목 올림 / 키보드로 가리킴 — 회색 바탕 + 잉크 글", <div key="e" className="dsf-c1-ddhi"><DdFig open /></div>],
        ]}
      />
      <ForceOn
        items={[
          { sel: ".dsf-c1-ddh .opk-dd-btn", cls: "ds-hover" },
          { sel: ".dsf-c1-ddk .opk-dd-btn", cls: "ds-focus" },
          { sel: ".dsf-c1-ddhi .opk-dd-list li:first-child button", cls: "hi" },
        ]}
      />
    </div>
  ),
  "dropdown-do-calc": (
    <div className="dsf-c1-pad">
      <div className="sy-fields dsf-c1-calc">
        <label>
          <span>개구부 폭</span>
          <input type="number" defaultValue={1800} readOnly />
          <em>mm</em>
        </label>
        <label>
          <span>개구부 높이</span>
          <input type="number" defaultValue={2400} readOnly />
          <em>mm</em>
        </label>
        <DdFig />
      </div>
    </div>
  ),
  "dropdown-dont-form": (
    <div className="opk-form dsf-c1-pad dsf-c1-w dsf-c1-ddform">
      <TextField label="이름" name="n">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <p className="ct-lb">관심 있는 문 방식</p>
      <DdPlain options={METHODS} placeholder="아직 모르겠어요" />
    </div>
  ),
  "dropdown-do-unit": (
    <div className="dsf-c1-pad">
      <DdFig />
    </div>
  ),
  "dropdown-dont-unit": (
    <div className="dsf-c1-pad">
      <DdFig unit={false} value="10" labels={["8mm", "10mm", "11mm"]} />
    </div>
  ),

  /* ── 선택 칩 ── */
  "chip-state-grid": (
    <div className="dsf-states dsf-c1-st">
      <Row
        items={[
          ["기본", <CH key="a" />],
          ["올림", <CH key="b" tag="dsf-c1-chh" />],
          ["누름", <CH key="c" tag="dsf-c1-cha" />],
          ["초점", <CH key="d" tag="dsf-c1-chf" />],
          ["고름", <CH key="e" on />],
          ["고름 + 올림", <CH key="f" on tag="dsf-c1-choh" />],
          ["사용 안 함", <CH key="g" off />],
        ]}
      />
      <ForceOn
        items={[
          chF("dsf-c1-chh", "ds-hover", ["data-hover"]),
          chF("dsf-c1-cha", "ds-hover ds-active", ["data-hover", "data-active"]),
          chF("dsf-c1-chf", "ds-focus", ["data-focus-visible", "data-focus"]),
          chF("dsf-c1-choh", "ds-hover", ["data-hover"]),
        ]}
      />
    </div>
  ),
  "chip-do-few": <Radio aria="희망 시간대" items={["오전", "오후", "상관없음"]} value="상관없음" />,
  "chip-dont-many": <Radio aria="관심 있는 문 방식" items={METHODS} value={METHODS[0]} />,
  "chip-do-short": <Radio aria="문을 달 공간" items={["현관", "거실", "주방", "드레스룸"]} value="거실" />,
  "chip-dont-long": <Radio aria="문을 달 공간" items={["현관에 달 문", "거실에 달 문", "주방에 달 문", "드레스룸에 달 문"]} value="거실에 달 문" />,
};
