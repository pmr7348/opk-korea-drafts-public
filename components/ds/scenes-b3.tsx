import { Badge } from "seed-design/ui/badge";
import { Callout } from "seed-design/ui/callout";
import GHeader from "@/components/g/GHeader";
import { designs, getMethod } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import FrameMarkers from "./FrameMarkers";
import ForceOn from "./ForceOn";

/**
 * 부품 상세 3묶음(배지 · 안내 상자 · 비교함 · 헤더와 메뉴) 미리보기 장면.
 * 비교함은 담은 목록을 브라우저(localStorage opk-compare)에 저장해 사이트와 같은 저장소를 쓰므로, 문서 장면은 저장소를 건드리지 않고
 * CompareTray / CompareToggle 과 같은 마크업 · className 으로 고정해 그린다(components/c/CompareTray.tsx 와 맞춰 둘 것)
 */
const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;
const two = designs.filter((d) => d.space === "거실").slice(0, 2);
const Plus = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
);
const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);
function Tray({ n }: { n: number }) {
  const items = two.slice(0, n);
  return (
    <div className="ctray dsf-ctray" role="region" aria-label="비교함 (보기)">
      <ul className="ctray-items">
        {items.map((d) => (
          <li key={d.slug + d.method}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(d.image.src)} alt={`${getMethod(d.method)?.name} ${d.name}`} />
            <button type="button" aria-label={`${d.name} 빼기`}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 3l6 6M9 3 3 9" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <p className="ctray-n">
        <span className="ctray-c">
          <b>{n}</b> / 3
        </span>
        <span className="ctray-msg">{n < 2 ? "하나 더 담으면 나란히 비교할 수 있어요" : "하나 더 담을 수 있어요"}</span>
      </p>
      <button type="button" className="ctray-clear">
        모두 빼기
      </button>
      {n < 2 ? (
        <span className="ctray-go is-off" aria-disabled="true">
          비교하기
        </span>
      ) : (
        <a href="/doors/compare" className="ctray-go">
          {n}개 비교하기
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h12M9 3l5 5-5 5" />
          </svg>
        </a>
      )}
    </div>
  );
}

export const SCENES_B3: Record<string, React.ReactNode> = {
  /* ── 배지 ── */
  "badge-anatomy": (
    <div className="dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-badge__root", at: "tl" },
          { n: 2, sel: ".seed-badge__label, .seed-badge__root > span", at: "r" },
          { n: 3, sel: ".sg-note", at: "l" },
        ]}
      >
        <div className="dsf-row">
          <span className="dsf-zoom2">
            <Badge tone="brand" variant="weak">
              상담 무료
            </Badge>
          </span>
          <figure style={{ position: "relative", width: 220, aspectRatio: "4 / 5", margin: 0, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(two[0].image.src)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <figcaption className="sg-note">AI 연출 이미지</figcaption>
          </figure>
        </div>
      </FrameMarkers>
    </div>
  ),

  /* ── 안내 상자 ── */
  "callout-anatomy": (
    <div className="opk-form dsf-col dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".seed-callout__root", at: "tl" },
          { n: 2, sel: ".seed-callout__description, .seed-callout__root p, .seed-callout__root span", at: "r" },
        ]}
      >
        <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
      </FrameMarkers>
    </div>
  ),

  /* ── 비교함 ── */
  "compare-anatomy": (
    <div className="dsf-anat dsf-compare">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-ctg-off", at: "l" },
          { n: 2, sel: ".dsf-ctg-on", at: "r" },
          { n: 3, sel: ".ctray-items", at: "b" },
          { n: 4, sel: ".ctray-n", at: "b" },
          { n: 5, sel: ".ctray-clear", at: "b" },
          { n: 6, sel: ".ctray-go", at: "tr" },
        ]}
      >
        <div className="dsf-row">
          <button type="button" className="ctg inline dsf-ctg-off" aria-pressed="false">
            <Plus />
            <span className="ctg-t">비교함에 담기</span>
          </button>
          <button type="button" className="ctg inline on dsf-ctg-on" aria-pressed="true">
            <Check />
            <span className="ctg-t">담았어요</span>
          </button>
        </div>
        <Tray n={2} />
      </FrameMarkers>
    </div>
  ),
  "compare-states": (
    <div className="dsf-compare">
      <Label>담기 버튼 — 기본 / 올림 / 담음</Label>
      <div className="dsf-row dsf-ctg-states">
        <button type="button" className="ctg inline" aria-pressed="false">
          <Plus />
          <span className="ctg-t">비교함에 담기</span>
        </button>
        <button type="button" className="ctg inline" aria-pressed="false">
          <Plus />
          <span className="ctg-t">비교함에 담기</span>
        </button>
        <button type="button" className="ctg inline on" aria-pressed="true">
          <Check />
          <span className="ctg-t">담았어요</span>
        </button>
      </div>
      <Label>비교함 — 1개 담음(비교하기 꺼짐) / 2개 담음</Label>
      <div className="dsf-trays">
        <Tray n={1} />
        <Tray n={2} />
      </div>
      <ForceOn items={[{ sel: ".dsf-ctg-states .ctg:nth-child(2)", cls: "ds-hover" }]} />
    </div>
  ),

  /* ── 헤더와 메뉴 ── */
  "header-anatomy": (
    <div className="dsf-header dsf-header-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".gh-logo", at: "b" },
          { n: 2, sel: ".gh-util", at: "tl" },
          { n: 3, sel: ".gh-col:first-child .gh-g", at: "b" },
          { n: 4, sel: ".gh-cta", at: "b" },
        ]}
      >
        <GHeader />
      </FrameMarkers>
    </div>
  ),
};
