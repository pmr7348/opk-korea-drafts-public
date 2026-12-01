import { SubCards, SubSecHead, SubStats } from "@/components/site/sub";
import { DayEveToggle } from "@/components/c/DayEve";
import { designs, getMethod, manufacturing } from "@/content/site";
import { eveningOf } from "@/content/evening";
import { thumb } from "@/components/site/thumb";
import FrameMarkers from "./FrameMarkers";
import ForceOn from "./ForceOn";

/**
 * 부품 상세 2묶음(카드 · 3D 열림 카드 · 아침 / 저녁 · 구간 머리 · 숫자 카드) 미리보기 장면 — 사이트의 실제 부품 · className
 */
const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;
const living = designs.filter((d) => d.space === "거실").slice(0, 2);
const cards = (motion = false) =>
  living.map((d) => ({
    img: d.image.src,
    title: d.name,
    sub: d.mood,
    href: `/doors/${d.method}/${d.slug}`,
    badge: getMethod(d.method)?.name.replace(/\s*도어$/, ""),
    cmp: `${d.method}/${d.slug}`,
    ...(motion ? { motion: d.method, motionName: getMethod(d.method)?.name } : {}),
  }));
const STATS = [
  { label: "단종 뒤 부품 공급", value: "7", unit: "년", sub: "모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." },
  { label: "국내외 특허", value: "약 1,000", unit: "건", sub: "끝에서 천천히 멈추는 장치처럼 직접 개발한 기술이 들어가요." },
];
const d0 = living[0];
const eve = eveningOf(d0.image.src)!;

export const SCENES_B2: Record<string, React.ReactNode> = {
  /* ── 카드 ── */
  "card-anatomy": (
    <div className="dsf-anat dsf-anat-card">
      <FrameMarkers
        items={[
          { n: 1, sel: ".sg-cards li:first-child figure", at: "tl" },
          { n: 2, sel: ".sg-cards li:first-child .sg-note", at: "l" },
          { n: 3, sel: ".sg-cards li:first-child .sg-card-k span", at: "l" },
          { n: 4, sel: ".sg-cards li:first-child .sg-card-k svg", at: "t" },
          { n: 5, sel: ".sg-cards li:first-child h3", at: "l" },
          { n: 6, sel: ".sg-cards li:first-child .sg-card-s", at: "l" },
        ]}
      >
        <SubCards title="거실 디자인" items={cards()} />
      </FrameMarkers>
    </div>
  ),
  // 11-24 시각 QA: 「종류」 표는 두 가지인데 미리보기는 디자인 카드 4장뿐이던 것 — 한 장씩 나란히
  "card-kinds": (
    <div className="dsf-card-kinds">
      <div>
        <Label>디자인 카드 — 링크 + 비교함 담기</Label>
        <SubCards title="디자인 카드" items={cards().slice(0, 1)} />
      </div>
      <div>
        <Label>안내 카드 — 링크 없음(회사)</Label>
        <SubCards title="안내 카드" items={[{ img: manufacturing[0].photo, title: manufacturing[0].title, sub: manufacturing[0].desc, badge: "01" }]} />
      </div>
    </div>
  ),
  "card-states": (
    <div className="dsf-card-states">
      <Label>왼쪽 기본 / 오른쪽 올림 — 사진이 1.05배로 커지고 화살표가 초록으로 4px 이동, 비교함 담기가 펼쳐져요</Label>
      <SubCards title="거실 디자인" items={cards()} />
      <ForceOn
        items={[
          { sel: ".dsf-card-states .sg-cards li:nth-child(2)", cls: "ds-hover" },
          { sel: ".dsf-card-states .sg-cards li:nth-child(2) > a", cls: "ds-hover" },
          { sel: ".dsf-card-states .sg-cards li:nth-child(2) .ctg", cls: "ds-hover" },
        ]}
      />
    </div>
  ),

  /* ── 3D 열림 카드 ── */
  "doorcard-states": (
    <div className="dsf-door-states">
      <Label>왼쪽 기본(사진) / 오른쪽 재생 중(3D 영상 + 「3D 연출」 표시) — 재생 장면은 영상 첫 화면으로 고정</Label>
      <SubCards title="거실 디자인" items={cards(true)} />
      <ForceOn items={[{ sel: ".dsf-door-states .sg-cards li:nth-child(2) figure", cls: "is-motion" }]} />
    </div>
  ),
  "doorcard-anatomy": (
    <div className="dsf-anat dsf-anat-card dsf-door-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".sg-cards li:first-child figure > img", at: "tl" },
          { n: 2, sel: ".sg-cards li:first-child .cm-video", at: "c" },
          { n: 3, sel: ".sg-cards li:first-child .cm-note", at: "l" },
        ]}
      >
        <SubCards title="거실 디자인" items={cards(true)} />
      </FrameMarkers>
      <ForceOn items={[{ sel: ".dsf-door-anat .sg-cards li:first-child figure", cls: "is-motion" }]} />
    </div>
  ),

  /* ── 아침 / 저녁 ── */
  "dayeve-anatomy": (
    <div className="dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".de-toggle", at: "l" },
          { n: 2, sel: ".dsf-de figure:first-child", at: "tl" },
          { n: 3, sel: ".dsf-de figure:last-child", at: "tl" },
        ]}
      >
        <div className="dsf-row">
          <DayEveToggle />
        </div>
        <div className="dsf-row dsf-de">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(d0.image.src)} alt="" />
            <figcaption>아침(낮 사진)</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(eve)} alt="" />
            <figcaption>저녁(같은 문, 조명만 저녁)</figcaption>
          </figure>
        </div>
      </FrameMarkers>
    </div>
  ),
  "dayeve-states": (
    <div className="dsf-de-states sg-sec">
      <Label>왼쪽 아침 / 오른쪽 저녁 — 저녁 사진이 낮 사진 위에 겹쳐 0.6초에 걸쳐 나타나요 (SubCards 카드 마크업 그대로)</Label>
      <ul className="g4 sg-cards">
        {[false, true].map((on) => (
          <li key={String(on)}>
            <a href={`/doors/${d0.method}/${d0.slug}`}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(d0.image.src)} alt="" />
                {on && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="de-eve on" src={thumb(eve)} alt="" />
                )}
                <figcaption className="sg-note">AI 연출 이미지</figcaption>
              </figure>
              <p className="sg-card-k">
                <span>{on ? "저녁" : "아침"}</span>
              </p>
              <h3>{d0.name}</h3>
            </a>
          </li>
        ))}
      </ul>
    </div>
  ),

  /* ── 구간 머리 ── */
  "head-anatomy": (
    <div className="dsf-anat-head">
      <FrameMarkers
        items={[
          { n: 1, sel: ".sg-sec-head h2", at: "tl" },
          { n: 2, sel: ".sg-sec-note", at: "tl" },
          { n: 3, sel: ".sg-sec-link", at: "l" },
        ]}
      >
        <div className="sg-sec">
          <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
        </div>
      </FrameMarkers>
    </div>
  ),
  "head-variants": (
    <>
      <Label>제목만</Label>
      <div className="sg-sec">
        <SubSecHead title="자주 묻는 질문" />
      </div>
      <Label>제목 + 설명</Label>
      <div className="sg-sec">
        <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" />
      </div>
      <Label>제목 + 버튼</Label>
      <div className="sg-sec">
        <SubSecHead title="문 방식" link={{ href: "/doors", label: "문 방식 모두 보기" }} />
      </div>
      <Label>제목 + 버튼 + 아침 / 저녁</Label>
      <div className="sg-sec">
        <SubSecHead title="거실 디자인" link={{ href: "/doors/spaces/living", label: "거실 문 모두 보기" }} extra={<DayEveToggle />} />
      </div>
    </>
  ),

  /* ── 숫자 카드 ── */
  "stats-anatomy": (
    <div className="dsf-anat-head">
      <FrameMarkers
        items={[
          { n: 1, sel: ".sg-stats li:first-child .sg-stat-l", at: "tl" },
          { n: 2, sel: ".sg-stats li:first-child .sg-stat-v", at: "l" },
          { n: 3, sel: ".sg-stats li:first-child .sg-stat-v small", at: "t" },
          { n: 4, sel: ".sg-stats li:first-child .sg-stat-s", at: "l" },
          { n: 5, sel: ".sg-stats ul", at: "tr" },
        ]}
      >
        <SubStats title="숫자로 보는 OPK 본사" items={STATS} />
      </FrameMarkers>
    </div>
  ),
};
