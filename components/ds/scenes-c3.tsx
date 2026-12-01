import { Badge } from "seed-design/ui/badge";
import { Callout } from "seed-design/ui/callout";
import { TextField, TextFieldInput } from "seed-design/ui/text-field";
import Btn from "@/components/r/Btn";
import { methodGuide } from "@/content/methodGuide";
import { bannerImage, designs, getMethod, liveMethods } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import ForceOn from "./ForceOn";
import { CzInline } from "./demos-c3";

/**
 * 11-26 상세 쪽 버튼 기준 맞춤 — 갈래 3 장면(상태 고정 미리보기, 쓰는 법 이렇게 / 하지 않아요 그림)
 * 장면 이름은 <부품>-states, <부품>-do-<낱말>, <부품>-dont-<낱말>
 * 모두 사이트의 실제 className / 부품. 상태 고정은 .ds-hover / .ds-focus / .ds-active(ForceStates) 또는 ForceOn.
 */
const Label = ({ children }: { children: React.ReactNode }) => <p className="dsf-label">{children}</p>;
const Fig = ({ k, children, className }: { k: string; children: React.ReactNode; className?: string }) => (
  <figure className={className}>
    {children}
    <figcaption>{k}</figcaption>
  </figure>
);
/** 넓은 부품(질문 줄, 안내 상자, 카드)용 — 왼쪽 상태 이름, 오른쪽 부품 */
const VRow = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="dsf-c3-vrow">
    <span className="dsf-c3-vk">{k}</span>
    <div className="dsf-c3-vv">{children}</div>
  </div>
);

/* ── 자주 묻는 질문 — MethodFaq(components/c/MethodGuide.tsx)와 같은 마크업 ── */
const faq = methodGuide["pocket"].faq;
function Faq({ items, open = [], cls = [] }: { items: { q: string; a: string }[]; open?: number[]; cls?: string[] }) {
  return (
    <section className="px-sec mg-faq">
      <div>
        {items.map((f, i) => (
          <details key={f.q} open={open.includes(i)}>
            <summary className={cls[i]}>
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

/* ── 비교함 — CompareToggle / CompareTray 와 같은 마크업(저장소는 건드리지 않음) ── */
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
const Ctg = ({ on = false, cls = "", inline = true }: { on?: boolean; cls?: string; inline?: boolean }) => (
  <button type="button" className={`ctg${inline ? " inline" : ""}${on ? " on" : ""}${cls ? ` ${cls}` : ""}`} aria-pressed={on} aria-label={inline ? undefined : on ? "비교함에서 빼기" : "비교함에 담기"}>
    {on ? <Check /> : <Plus />}
    <span className="ctg-t">{on ? "담았어요" : inline ? "비교함에 담기" : "비교"}</span>
  </button>
);
function Tray({ n, msg = true }: { n: number; msg?: boolean }) {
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
        {msg && <span className="ctray-msg">{n < 2 ? "하나 더 담으면 나란히 비교할 수 있어요" : n < 3 ? "하나 더 담을 수 있어요" : "하나를 빼고 담아 주세요"}</span>}
      </p>
      {n >= 2 && (
        <button type="button" className="ctray-clear">
          모두 빼기
        </button>
      )}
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
/** 카드 — 사진 링크(a)와 담기 버튼(형제). bad 면 버튼을 링크 안에 넣은 잘못된 구조 */
function CmpCard({ bad = false }: { bad?: boolean }) {
  const d = two[0];
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={thumb(d.image.src)} alt="" />
  );
  return (
    <div className={`dsf-c3-card${bad ? " bad" : ""}`}>
      {bad ? (
        <a href="#detail" className="dsf-c3-link">
          {img}
          <Ctg cls="dsf-c3-in" />
          <b>{d.name}</b>
        </a>
      ) : (
        <>
          <a href="#detail" className="dsf-c3-link">
            {img}
            <b>{d.name}</b>
          </a>
          <Ctg cls="dsf-c3-in" />
        </>
      )}
      <span className="dsf-c3-zone">누르면 상세로 가는 곳</span>
      <span className={`dsf-c3-zone2${bad ? " bad" : ""}`}>{bad ? "+ 를 눌러도 상세로 넘어가요" : "+ 는 담기만 하는 따로 된 버튼"}</span>
    </div>
  );
}

/* ── 홈 슬라이드 — GSlides 와 같은 사진 막, 같은 데이터(liveMethods, bannerImage) ── */
const en2 = (en: string): [string, string] => {
  const w = en.split(" ");
  return w.length > 1 ? [w[0], w.slice(1).join(" ")] : [en, "Door"];
};
const sl = liveMethods.slice(0, 3).map((m) => ({ img: bannerImage[m.slug], en: en2(m.en), name: m.name, desc: m.lead, slug: m.slug }));
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);
function MiniSlide({ i = 1, cover, children }: { i?: number; cover?: number; children?: React.ReactNode }) {
  const s = sl[i];
  return (
    <div className="dsf-c3-slide">
      <figure className="gs-img dsf-c3-gimg" style={{ clipPath: "inset(0)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.img} alt="" />
      </figure>
      {cover !== undefined && (
        <figure className="gs-img dsf-c3-gimg" style={{ clipPath: `inset(${cover}% 0 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sl[i + 1].img} alt="" />
        </figure>
      )}
      {children}
    </div>
  );
}

/* ── 단계형 폼 — ConsultSteps 와 같은 마크업(01 상담 방법 카드, 내 신청, 보내기) ── */
const TickSvg = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);
const WAY = { v: "쇼룸 방문", en: "Showroom", img: "/media/partners/pp-dealer.webp", desc: "8가지 방식을 실제 크기로 열어 보고, 유리와 프레임 샘플을 대 보며 정해요." };
const Way = ({ on = false, cls = "", inCls = "" }: { on?: boolean; cls?: string; inCls?: string }) => (
  <label className={`ct-way dsf-c3-way${on ? " on" : ""}${cls ? ` ${cls}` : ""}`}>
    <input type="radio" name={`w${cls}${on}${inCls}`} defaultChecked={on} className={inCls || undefined} />
    <span className="ct-way-ph">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={WAY.img} alt="" />
      <i className="ct-tick">
        <TickSvg />
      </i>
    </span>
    <span className="ct-way-in">
      <span className="ct-way-en">{WAY.en}</span>
      <b>{WAY.v}</b>
    </span>
  </label>
);
const Submit = ({ cls = "", busy = false }: { cls?: string; busy?: boolean }) => (
  <button type="button" className={`ct-submit${cls ? ` ${cls}` : ""}`} disabled={busy} aria-busy={busy}>
    쇼룸 방문 신청하기
    <span aria-hidden="true">→</span>
  </button>
);
const Sum = ({ left }: { left: number }) => (
  <div className="ct-sum dsf-c3-sum">
    <div className="ct-sum-h">
      <b>내 신청</b>
      <span className={left ? "" : "ok"}>{left ? `필수 ${left}개 남음` : "신청 준비 완료"}</span>
    </div>
    <ul className="ct-req">
      <li className={left ? "" : "ok"}>
        <TickSvg />
        이름
      </li>
      <li className={left ? "" : "ok"}>
        <TickSvg />
        휴대폰 번호
      </li>
      <li className={left ? "" : "ok"}>
        <TickSvg />
        동의
      </li>
    </ul>
  </div>
);
const StepHead = ({ idx, q, d }: { idx: string; q: string; d: string }) => (
  <fieldset className="ct-step dsf-c3-step">
    <legend className="ct-step-h">
      <span className="ct-idx">{idx}</span>
      <b>{q}</b>
      <small>{d}</small>
    </legend>
  </fieldset>
);

const d0 = designs[0];

export const SCENES_C3: Record<string, React.ReactNode> = {
  /* ═════ 자주 묻는 질문 ═════ */
  "accordion-states": (
    <div className="dsf-c3-v">
      <VRow k="기본">
        <Faq items={faq.slice(0, 1)} />
      </VRow>
      <VRow k="올림">
        <Faq items={faq.slice(0, 1)} cls={["ds-hover"]} />
      </VRow>
      <VRow k="초점">
        <Faq items={faq.slice(0, 1)} cls={["ds-focus"]} />
      </VRow>
      <VRow k="누름">
        <Faq items={faq.slice(0, 1)} cls={["ds-hover ds-active"]} />
      </VRow>
      <VRow k="열림">
        <Faq items={faq.slice(0, 1)} open={[0]} />
      </VRow>
    </div>
  ),
  "accordion-do-voice": <Faq items={faq.slice(0, 1)} open={[0]} />,
  "accordion-dont-voice": (
    // copy-lint-ignore — 하지 말 것 예시(회사 말로 묻기)
    <Faq items={[{ q: "OPK 레일 시스템의 유지보수 정책은?", a: "당사 레일 시스템은 정기 유지보수 정책에 따라 관리됩니다." }]} open={[0]} />
  ),

  /* ═════ 배지 ═════ */
  "badge-states": (
    <div className="dsf-states">
      <div className="dsf-state-row">
        <span className="dsf-state-k">글 옆</span>
        <Fig k="neutral weak">
          <Badge tone="neutral" variant="weak">
            오픈 준비 중
          </Badge>
        </Fig>
        <Fig k="brand weak">
          <Badge tone="brand" variant="weak">
            상담 무료
          </Badge>
        </Fig>
        <Fig k="neutral solid">
          <Badge tone="neutral" variant="solid">
            NEW
          </Badge>
        </Fig>
      </div>
      <div className="dsf-state-row">
        <span className="dsf-state-k">사진 위</span>
        <Fig k="밝은 사진">
          <span className="dsf-c3-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/thumb/generated/looks/pocket-d2.webp" alt="" />
            <span className="sg-note">AI 연출 이미지</span>
          </span>
        </Fig>
        <Fig k="어두운 사진">
          <span className="dsf-c3-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sl[0].img} alt="" />
            <span className="sg-note">AI 연출 이미지</span>
          </span>
        </Fig>
        <Fig k="3D 영상 위">
          <span className="dsf-c3-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/motion/pocket-poster.jpg" alt="" />
            <span className="sg-note">3D 연출 / 포켓 여는 모습</span>
          </span>
        </Fig>
      </div>
    </div>
  ),
  "badge-do-status": (
    <div className="dsf-row dsf-pad dsf-c3-title">
      <b>OPK 성수 쇼룸</b>
      <Badge tone="neutral" variant="weak">
        오픈 준비 중
      </Badge>
    </div>
  ),
  "badge-dont-memo": (
    // copy-lint-ignore — 하지 말 것 예시(내부 메모를 배지로)
    <div className="dsf-row dsf-pad dsf-c3-title">
      <b>OPK 성수 쇼룸</b>
      <Badge tone="neutral" variant="weak">
        확인 중
      </Badge>
      <Badge tone="neutral" variant="solid">
        TBD
      </Badge>
    </div>
  ),
  "badge-do-one": (
    <div className="dsf-row dsf-pad dsf-c3-title">
      <b>상담 신청</b>
      <Badge tone="brand" variant="weak">
        상담 무료
      </Badge>
    </div>
  ),
  "badge-dont-many": (
    <div className="dsf-row dsf-pad dsf-c3-title">
      <b>상담 신청</b>
      <Badge tone="brand" variant="weak">
        상담 무료
      </Badge>
      <Badge tone="neutral" variant="solid">
        NEW
      </Badge>
      <Badge tone="neutral" variant="weak">
        인기
      </Badge>
      <Badge tone="brand" variant="weak">
        당일 연락
      </Badge>
    </div>
  ),

  /* ═════ 안내 상자 ═════ */
  "callout-states": (
    <div className="dsf-c3-v opk-form">
      <VRow k="보내기 전">
        <div className="dsf-c3-form">
          <Callout tone="neutral" description="상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요." />
          <p className="dsf-c3-note">빨간 요약 상자는 아직 없어요</p>
        </div>
      </VRow>
      <VRow k="보낸 뒤 빠진 칸">
        <div className="dsf-c3-form">
          <Callout tone="critical" role="alert" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
        </div>
      </VRow>
      <VRow k="하나 고친 뒤">
        <div className="dsf-c3-form">
          <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 1개 있어요. 빨간 칸을 채워 주세요." />
        </div>
      </VRow>
      <VRow k="모두 고친 뒤">
        <p className="dsf-c3-note">상자가 사라져요</p>
      </VRow>
    </div>
  ),
  "callout-do-count": (
    <div className="opk-form dsf-col dsf-pad">
      <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
    </div>
  ),
  "callout-dont-vague": (
    // copy-lint-ignore — 하지 말 것 예시(막연한 오류)
    <div className="opk-form dsf-col dsf-pad">
      <Callout tone="critical" className="cf-err-sum" description="오류가 발생했습니다." />
    </div>
  ),
  "callout-do-near": (
    <div className="opk-form dsf-col dsf-pad dsf-c3-form">
      <TextField label="이름" showRequiredIndicator invalid errorMessage="이름을 적어 주세요.">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 1개 있어요. 빨간 칸을 채워 주세요." />
      <Submit />
    </div>
  ),
  "callout-dont-far": (
    <div className="opk-form dsf-col dsf-pad dsf-c3-form">
      <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 1개 있어요. 빨간 칸을 채워 주세요." />
      <TextField label="사는 지역">
        <TextFieldInput placeholder="예) 서울 마포구" />
      </TextField>
      <TextField label="이름" showRequiredIndicator>
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <Submit />
    </div>
  ),

  /* ═════ 비교함 ═════ */
  "compare-states-all": (
    <div className="dsf-compare">
      <div className="dsf-states">
        <div className="dsf-state-row">
          <span className="dsf-state-k">글 옆</span>
          <Fig k="기본">
            <Ctg />
          </Fig>
          <Fig k="올림">
            <Ctg cls="ds-hover" />
          </Fig>
          <Fig k="초점">
            <Ctg cls="ds-focus" />
          </Fig>
          <Fig k="누름">
            <Ctg cls="ds-hover ds-active" />
          </Fig>
          <Fig k="담음">
            <Ctg on />
          </Fig>
        </div>
        <div className="dsf-state-row">
          <span className="dsf-state-k">사진 위</span>
          {[
            ["기본", false, ""],
            ["올림 (펼침)", false, "ds-hover"],
            ["초점 (펼침)", false, "ds-focus"],
            ["담음", true, ""],
          ].map(([k, on, cls]) => (
            <Fig key={k as string} k={k as string}>
              <ul className="dsf-c3-cardph">
                <li className={`has-ctg${cls === "ds-hover" ? " dsf-c3-hv" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(two[0].image.src)} alt="" />
                  <Ctg inline={false} on={on as boolean} cls={cls as string} />
                </li>
              </ul>
            </Fig>
          ))}
        </div>
      </div>
      <Label>비교함 — 1개(비교하기 꺼짐, 사용 안 함) / 2개(비교하기 켜짐)</Label>
      <div className="dsf-trays">
        <Tray n={1} />
        <Tray n={2} />
      </div>
    </div>
  ),
  "compare-do-sibling": (
    <div className="dsf-pad dsf-c3-cardwrap">
      <CmpCard />
    </div>
  ),
  "compare-dont-sibling": (
    <div className="dsf-pad dsf-c3-cardwrap">
      <CmpCard bad />
    </div>
  ),
  "compare-do-next": (
    <div className="dsf-compare dsf-c3-trayone">
      <Tray n={1} />
    </div>
  ),
  "compare-dont-next": (
    <div className="dsf-compare dsf-c3-trayone">
      <Tray n={1} msg={false} />
    </div>
  ),

  /* ═════ 옆 패널 ═════ */
  "side-panel-states": (
    <div className="dsf-states">
      <div className="dsf-state-row">
        <span className="dsf-state-k">여는 버튼</span>
        {[
          ["기본", ""],
          ["올림", "ds-hover"],
          ["초점", "ds-focus"],
          ["누름", "ds-hover ds-active"],
          ["숨음 (푸터 보임)", "off"],
        ].map(([k, cls]) => (
          <Fig key={k} k={k}>
            <span className="dsf-c3-czwrap">
              <button type="button" className={`czp-fixed dsf-c3-czp${cls ? ` ${cls}` : ""}`} aria-haspopup="dialog">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
                맞춤 옵션
              </button>
            </span>
          </Fig>
        ))}
      </div>
      <div className="dsf-state-row">
        <span className="dsf-state-k">옵션 칩</span>
        <div className="dsf-c3-czchips">
          <CzInline design={d0} methodName={getMethod(d0.method)?.name ?? ""} only="frame" />
          <p className="dsf-c3-note">왼쪽부터 고름 / 올림 / 초점 / 누름 / 기본</p>
        </div>
      </div>
      <ForceOn
        items={[
          { sel: ".dsf-c3-czchips .seed-chip__root:nth-child(2)", attr: ["data-hover"] },
          { sel: ".dsf-c3-czchips .seed-chip__root:nth-child(3)", attr: ["data-focus", "data-focus-visible"] },
          { sel: ".dsf-c3-czchips .seed-chip__root:nth-child(4)", attr: ["data-hover", "data-active", "data-pressed"] },
        ]}
      />
    </div>
  ),
  "side-panel-do-options": (
    <div className="dsf-c3-panel">
      <div className="dsf-c3-panel-h">
        <b>나만의 문으로</b>
        <small>프레임과 유리, 손잡이, 간살을 고르면 상담 신청서에 그대로 담깁니다.</small>
      </div>
      <CzInline design={d0} methodName={getMethod(d0.method)?.name ?? ""} only="frame" />
    </div>
  ),
  "side-panel-dont-flow": (
    <div className="dsf-c3-panel">
      <div className="dsf-c3-panel-h">
        <b>상담 신청</b>
        <small>네 단계를 모두 채워 주세요.</small>
      </div>
      <StepHead idx="01" q="어떻게 상담할까요?" d="편한 방법을 하나 골라 주세요." />
      <StepHead idx="02" q="언제가 편하세요?" d="날짜와 시간대를 골라 주세요." />
      <StepHead idx="03" q="어떤 문을 생각하세요?" d="공간과 방식을 골라 주세요." />
    </div>
  ),
  "side-panel-do-float": (
    <div className="dsf-c3-page">
      <div className="dsf-c3-lines" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <button type="button" className="czp-fixed dsf-c3-czp dsf-c3-float" aria-haspopup="dialog">
        맞춤 옵션
      </button>
    </div>
  ),
  "side-panel-dont-float": (
    <div className="dsf-c3-page">
      <div className="dsf-c3-lines" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="dsf-c3-foot">
        <span>OPK 주식회사 / 사업자 등록 번호 000-00-00000</span>
        <span>개인정보처리방침 / 이용 약관</span>
      </div>
      <button type="button" className="czp-fixed dsf-c3-czp dsf-c3-float" aria-haspopup="dialog">
        맞춤 옵션
      </button>
    </div>
  ),

  /* ═════ 홈 슬라이드 ═════ */
  "home-slides-states": (
    <div className="dsf-states dsf-c3-gsst">
      <div className="dsf-state-row">
        <span className="dsf-state-k">장</span>
        <Fig k="지금 장">
          <MiniSlide i={1} />
        </Fig>
        <Fig k="다음 장이 아래에서 덮는 중">
          <MiniSlide i={1} cover={45} />
        </Fig>
        <Fig k="다음 장">
          <MiniSlide i={2} />
        </Fig>
      </div>
      <div className="dsf-state-row dark">
        <span className="dsf-state-k">점</span>
        {[
          ["다른 장", ""],
          ["지금 장", "on"],
          ["초점", "ds-focus"],
        ].map(([k, cls]) => (
          <Fig key={k} k={k}>
            <ol className="gs-dots dsf-c3-dots">
              <li>
                <button type="button" className={cls} aria-label="2연동 슬라이딩 도어 보기" />
              </li>
            </ol>
          </Fig>
        ))}
      </div>
      <div className="dsf-state-row dark">
        <span className="dsf-state-k">더 보기</span>
        {[
          ["기본", ""],
          ["올림", "ds-hover"],
          ["초점", "ds-focus"],
          ["누름", "ds-hover ds-active"],
        ].map(([k, cls]) => (
          <Fig key={k} k={k}>
            <a href={`/doors/${sl[0].slug}`} className={`g-more dsf-c3-more${cls ? ` ${cls}` : ""}`}>
              VIEW MORE
              <Arrow />
            </a>
          </Fig>
        ))}
      </div>
    </div>
  ),
  "home-slides-do-short": (
    <MiniSlide i={1}>
      <div className="dsf-c3-stxt">
        <p className="dsf-c3-sen">
          {sl[1].en[0]}
          <br />
          {sl[1].en[1]}
        </p>
        <p className="dsf-c3-sname">{sl[1].name}</p>
        <p className="dsf-c3-sdesc">{sl[1].desc}</p>
      </div>
    </MiniSlide>
  ),
  "home-slides-dont-long": (
    <MiniSlide i={1}>
      <div className="dsf-c3-stxt">
        <p className="dsf-c3-sname">{sl[1].name}</p>
        <p className="dsf-c3-sdesc">
          {sl[1].desc} {liveMethods[2].lead} {liveMethods[3].lead} {liveMethods[4].lead}
        </p>
      </div>
    </MiniSlide>
  ),
  "home-slides-do-brand": (
    <MiniSlide i={2}>
      <div className="dsf-c3-stxt">
        <p className="dsf-c3-sen">
          {sl[2].en[0]}
          <br />
          {sl[2].en[1]}
        </p>
        <p className="dsf-c3-sname">{sl[2].name}</p>
      </div>
    </MiniSlide>
  ),
  "home-slides-dont-spec": (
    <MiniSlide i={2}>
      <div className="dsf-c3-stxt">
        <p className="dsf-c3-sname">{sl[2].name} 규격</p>
        <dl className="dsf-c3-sdl">
          {(getMethod(liveMethods[2].slug)?.specs ?? []).slice(0, 5).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </MiniSlide>
  ),

  /* ═════ 단계형 폼 ═════ */
  "step-form-states": (
    <div className="dsf-states sg-sec ct-sec dsf-c3-ct">
      <div className="dsf-state-row">
        <span className="dsf-state-k">방법 카드</span>
        <Fig k="기본">
          <Way />
        </Fig>
        <Fig k="올림">
          <Way cls="ds-hover" />
        </Fig>
        <Fig k="초점">
          <Way inCls="ds-focus" />
        </Fig>
        <Fig k="고름">
          <Way on />
        </Fig>
      </div>
      <div className="dsf-state-row">
        <span className="dsf-state-k">보내기</span>
        <Fig k="기본" className="dsf-c3-subfig">
          <Submit />
        </Fig>
        <Fig k="올림" className="dsf-c3-subfig">
          <Submit cls="ds-hover" />
        </Fig>
        <Fig k="초점" className="dsf-c3-subfig">
          <Submit cls="ds-focus" />
        </Fig>
        <Fig k="보내는 중 (사용 안 함)" className="dsf-c3-subfig">
          <Submit busy />
        </Fig>
      </div>
      <div className="dsf-state-row">
        <span className="dsf-state-k">내 신청</span>
        <Fig k="채우는 중">
          <Sum left={3} />
        </Fig>
        <Fig k="모두 채움">
          <Sum left={0} />
        </Fig>
      </div>
      <div className="dsf-state-row opk-form">
        <span className="dsf-state-k">오류</span>
        <Fig k="빠진 칸 (보내기 뒤)" className="dsf-c3-errfig">
          <TextField label="이름" showRequiredIndicator invalid errorMessage="이름을 적어 주세요.">
            <TextFieldInput placeholder="예) 홍길동" />
          </TextField>
        </Fig>
        <Fig k="버튼 위 요약" className="dsf-c3-errfig">
          <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
        </Fig>
      </div>
    </div>
  ),
  "step-form-do-question": (
    <div className="sg-sec ct-sec dsf-c3-ct dsf-pad">
      <StepHead idx="01" q="어떻게 상담할까요?" d="편한 방법을 하나 골라 주세요. 연락받을 때 바꿔도 돼요." />
    </div>
  ),
  "step-form-dont-question": (
    <div className="sg-sec ct-sec dsf-c3-ct dsf-pad">
      <StepHead idx="01" q="상담 방법 선택" d="상담 방법을 선택하십시오." />
    </div>
  ),
  "step-form-do-errors": (
    <div className="opk-form dsf-col dsf-pad dsf-c3-form">
      <TextField label="휴대폰 번호" showRequiredIndicator invalid errorMessage="연락받을 번호를 적어 주세요.">
        <TextFieldInput placeholder="예) 010-1234-5678" />
      </TextField>
      <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 1개 있어요. 빨간 칸을 채워 주세요." />
      <Submit />
    </div>
  ),
  "step-form-dont-errors": (
    <div className="opk-form dsf-col dsf-pad dsf-c3-form">
      <TextField label="휴대폰 번호" showRequiredIndicator invalid>
        <TextFieldInput placeholder="예) 010-1234-5678" />
      </TextField>
      <Submit />
    </div>
  ),
};
