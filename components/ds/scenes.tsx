import Btn from "@/components/r/Btn";
import { SubSecHead } from "@/components/site/sub";
import { methodGuide } from "@/content/methodGuide";
import FrameMarkers from "./FrameMarkers";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";

/**
 * /ds 부품 상세(시범: 버튼 · 자주 묻는 질문) 미리보기 장면 — 모두 사이트의 실제 부품 · 실제 className.
 * 상태 고정: .ds-hover / .ds-focus / .ds-active (ForceStates 가 사이트 CSS 규칙을 복제해 걸어 줌)
 */
const faq = methodGuide["pocket"].faq;

/** MethodFaq(components/c/MethodGuide.tsx)와 같은 마크업 — 열림 · 상태를 고정할 수 있게 */
function Faq({ items, open = [], summaryCls = [], head = true }: { items: { q: string; a: string }[]; open?: number[]; summaryCls?: string[]; head?: boolean }) {
  return (
    <section className="px-sec mg-faq">
      {head && <SubSecHead title="자주 묻는 질문" />}
      <div>
        {items.map((f, i) => (
          <details key={f.q} open={open.includes(i)}>
            <summary className={summaryCls[i]}>
              {f.q}
              <i className="px-plus" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;

export const SCENES: Record<string, React.ReactNode> = {
  /* ── 버튼 ── */
  "button-anatomy": (
    <div className="dsf-row dsf-pad dsf-anat">
      <FrameMarkers
        items={[
          { n: 1, sel: ".btn2", at: "l" },
          { n: 2, sel: ".btn2-t", at: "t" },
          { n: 3, sel: ".btn2-a", at: "bl" },
          { n: 4, sel: ".btn2-a", at: "r" },
        ]}
      >
        <Btn href="/showroom/consult">상담 신청</Btn>
      </FrameMarkers>
    </div>
  ),
  "button-states": (
    <div className="dsf-states">
      {(["line", "fill"] as const).map((look) => (
        <div key={look} className="dsf-state-row">
          <span className="dsf-state-k">{look}</span>
          {[
            ["기본", ""],
            ["올림", "ds-hover"],
            ["초점", "ds-focus"],
            ["누름", "ds-active ds-hover"],
          ].map(([k, cls]) => (
            <figure key={k}>
              <Btn href="/showroom/consult" look={look} className={cls}>
                상담 신청
              </Btn>
              <figcaption>{k}</figcaption>
            </figure>
          ))}
        </div>
      ))}
      <div className="dsf-state-row dark">
        <span className="dsf-state-k">light</span>
        {[
          ["기본", ""],
          ["올림", "ds-hover"],
          ["초점", "ds-focus"],
          ["누름", "ds-active ds-hover"],
        ].map(([k, cls]) => (
          <figure key={k}>
            <Btn href="/showroom/consult" look="light" className={cls}>
              상담 신청
            </Btn>
            <figcaption>{k}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  ),
  // 11-25 버튼 일관성 — 사이트의 누르는 것 네 가지(실제 className). 높이: A 48 / B 40 / B 아이콘 36 / C 44
  "button-kinds": (
    <div className="dsf-pad dsf-kinds">
      <Label>A 행동 버튼 — 두 칸 48px, 16px / 600 (주 행동 채움 1개 + 선)</Label>
      <div className="dsf-row">
        <Btn href="/showroom/consult" look="fill">
          상담 신청
        </Btn>
        <Btn href="/doors">문 방식 보기</Btn>
      </div>
      <Label>B 작은 도구 버튼 — 한 칸 + 아이콘 40px, 14px / 600, 흰 바탕 잉크 선</Label>
      <div className="dsf-row">
        <button type="button" className="dg-share">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          공유하기
        </button>
        <a className="sy-pdf" href="#pdf">
          카탈로그 PDF <i aria-hidden="true">↗</i>
        </a>
        <button type="button" className="czp-fixed" style={{ position: "static" }}>
          맞춤 옵션
        </button>
      </div>
      <Label>B 아이콘 — 사진 위 36px 정사각(비교 담기 + / 3D 열림 ▶), 누르는 영역 44px</Label>
      <div className="dsf-kinds-ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/thumb/doors/perfect-sliding-1.webp" alt="" />
        <button type="button" className="ctg" aria-label="비교함에 담기">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3.5v9M3.5 8h9" />
          </svg>
        </button>
        <button type="button" className="cm-play" aria-label="3D로 보기" style={{ display: "inline-flex", left: 12, bottom: 12 }}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3.5 2.2 10 6l-6.5 3.8z" />
          </svg>
        </button>
      </div>
      <Label>C 고르는 칩 — 44px, 14px / 500</Label>
      <ChipTabsRoot className="dl-chiptabs" defaultValue="거실" variant="neutralSolid" size="medium">
        <ChipTabsList aria-label="공간">
          {["전체", "거실", "방 사이", "드레스룸"].map((x) => (
            <ChipTabsTrigger key={x} value={x}>
              {x}
            </ChipTabsTrigger>
          ))}
        </ChipTabsList>
      </ChipTabsRoot>
      <Label>D 글 링크 — 상자 없이 밑줄 + 화살표</Label>
      <p className="da-guide dsf-kinds-link">
        <a href="#more">
          포켓도어 자세히 알아보기 <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  ),
  "button-icon": (
    <div className="dsf-row dsf-pad">
      <Btn href="/doors">문 방식 보기</Btn>
      <Btn href="https://map.naver.com" external>
        지도 보기
      </Btn>
    </div>
  ),
  "button-pair": (
    <>
      <Label>주요 행동 하나는 fill, 나머지는 line — 왼쪽부터 중요한 순서</Label>
      <div className="dsf-row">
        <Btn href="/showroom/consult" look="fill">
          상담 신청
        </Btn>
        <Btn href="/showroom">쇼룸 안내</Btn>
      </div>
    </>
  ),
  "button-dont-fill2": (
    <div className="dsf-row dsf-pad">
      <Btn href="/showroom/consult" look="fill">
        상담 신청
      </Btn>
      <Btn href="/showroom" look="fill">
        쇼룸 안내
      </Btn>
    </div>
  ),
  "button-dont-long": (
    <div className="dsf-row dsf-pad">
      <Btn href="/showroom/consult">여기를 눌러서 무료 상담을 신청하고 일정을 잡아 보세요</Btn>
    </div>
  ),

  /* ── 자주 묻는 질문 ── */
  "faq-anatomy": (
    <FrameMarkers
      items={[
        { n: 1, sel: ".mg-faq summary", at: "l" },
        { n: 2, sel: ".mg-faq summary", at: "c" },
        { n: 3, sel: ".mg-faq .px-plus", at: "l" },
        { n: 4, sel: ".mg-faq details[open] p", at: "l" },
        { n: 5, sel: ".mg-faq details", at: "br" },
      ]}
    >
      <div className="dsf-anat-faq">
        <Faq items={faq.slice(0, 2)} open={[0]} head={false} />
      </div>
    </FrameMarkers>
  ),
  "faq-open": (
    <>
      <Label>닫힘 — 질문만, 오른쪽 +</Label>
      <Faq items={faq.slice(0, 1)} head={false} />
      <Label>열림 — 답이 아래로 열리고 + 가 −</Label>
      <Faq items={faq.slice(1, 2)} open={[0]} head={false} />
    </>
  ),
  "faq-states": (
    <>
      <Label>기본 / 올림(글이 초록) / 초점(키보드)</Label>
      <Faq items={faq.slice(0, 3)} summaryCls={["", "ds-hover", "ds-focus"]} head={false} />
    </>
  ),
  "faq-multi": (
    <>
      <Label>여러 개를 함께 열 수 있어요 — 질문마다 따로 여닫음</Label>
      <Faq items={faq.slice(0, 3)} open={[0, 2]} head={false} />
    </>
  ),
  "faq-dont-single": <Faq items={faq.slice(0, 1)} head={false} />,
};
