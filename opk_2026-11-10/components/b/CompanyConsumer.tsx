import Link from "next/link";
import GCount from "@/components/g/GCount";
import { contact, showroom } from "@/content/site";

/**
 * 11-17: 브랜드 › 회사 — 소비자 관점 구간들. 「누가, 어디서, 문제가 생기면 누구에게」.
 * CoFacts(숫자 + 그래서) · CoFlow(문이 우리 집까지 오는 길) · CoKorea(OPK 코리아는 어떤 회사인가요 · 확인 중 값) · CoNow(지금 할 수 있는 것)
 * 회사 정보 · 연락처는 실제 값을 받기 전까지 「확인 중」으로 둔다 (지어낸 값 금지).
 */
const Ico = ({ d }: { d: React.ReactNode }) => (
  <svg className="cc-ico" viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);

export function CoFacts({ items }: { items: { v: string; k: string; so: string }[] }) {
  return (
    <section className="cc-facts" aria-label="숫자로 보는 OPK">
      <ul>
        {items.map((it, i) => (
          <li key={it.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <p className="cc-fv">
              {/* 11-26: 숫자는 화면에 들어오면 0부터 올라감 · 앞말(약)과 단위(년 · 명+ · ㎡ · 건)는 작게 */}
              {(() => {
                const m = it.v.match(/^(\D*?)([\d,]+)(.*)$/);
                if (!m) return it.v;
                const n = Number(m[2].replace(/,/g, ""));
                return (
                  <>
                    {m[1] && <span className="cc-fpre">{m[1].trim()}</span>}
                    <GCount to={n} comma={m[2].includes(",")} />
                    {m[3] && <span className="cc-funit">{m[3]}</span>}
                  </>
                );
              })()}
            </p>
            <b>{it.k}</b>
            <p className="cc-so">{it.so}</p>{/* 11-26: 「그래서」 알약 뺌 */}
          </li>
        ))}
      </ul>
      <p className="cc-fnote">수치는 OPK 본사 공식 자료 기준이에요.</p> {/* (가) PH-015 */}
    </section>
  );
}

export type FlowStep = { k: string; en: string; t: string; d: string; img: string };

// 11-18 dasom-v2: 머리 영문(kicker)을 바꿀 수 있게 — 다솜 회사 페이지는 「세 나라」 다음이라 쇼룸 → 우리 집 흐름으로 씀
export function CoFlow({ head, steps, kicker = "HOW IT COMES" }: { head: [string, string]; steps: FlowStep[]; kicker?: string }) {
  return (
    <section className="cc-sec cc-flow" aria-label={head.join(" ")}>
      <header className="cc-head">
        <p className="cc-k">{kicker}</p>
        <h2>
          <span>{head[0]}</span>
          <b>{head[1]}</b>
        </h2>
      </header>
      <ol>
        {steps.map((s, i) => (
          <li key={s.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <figure>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" />
              </div>
              <span className="cc-step">{String(i + 1).padStart(2, "0")}</span>
            </figure>
            <p className="cc-en">{s.en}</p>
            <b>
              <em>{s.k}</em>
              {s.t}
            </b>
            <p className="cc-d">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}


export function CoKorea() {
  const rows: { k: string; v: React.ReactNode; icon: React.ReactNode }[] = [
    { k: "회사", v: <>OPK 코리아 ((주)오피케이코리아)</>, icon: <><path d="M4 20V8l8-4 8 4v12" /><path d="M9 20v-6h6v6" className="g" /></> },
    { k: "쇼룸", v: <>{showroom.name} ({showroom.status})<br />{showroom.address} {/* (가) PH-005 — 08 #20: 오픈 전이라는 사실을 먼저 */}</>, icon: <><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" className="g" /></> },
    { k: "상담 신청", v: <><Link href="/showroom/consult">[상담 신청]</Link>을 남기면 영업일 1일 안에 연락드려요. 상담 시간은 {contact.hours}이에요. {/* (가) PH-001 · PH-007 · PH-012 */}</>, icon: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /><path d="M15 3a6 6 0 0 1 6 6" className="g" /></> },
    { k: "쇼룸 운영 시간", v: <>{showroom.hours} {/* (가) PH-006 */}</>, icon: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" className="g" /></> },
    { k: "A/S 접수", v: <>문에 붙은 QR로 접수해요 {/* (가) PH-002 */}</>, icon: <><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" /><path d="M14 14h2v2h-2zM18 18h2v2h-2" className="g" /></> },
    { k: "상호", v: <>(주)오피케이코리아 {/* (가) PH-003 대표 · 사업자등록번호 필수 확정 */}</>, icon: <><path d="M6 3h9l3 3v15H6z" /><path d="M9 10h6M9 14h6M9 18h3" className="g" /></> },
  ];
  return (
    <section className="cc-sec cc-korea" aria-labelledby="cc-korea-h">
      <div className="cc-korea-in">
        <header className="cc-head">
          <p className="cc-k">OPK KOREA</p>
          <h2 id="cc-korea-h">
            <span>한국 일은</span>
            <b>OPK 코리아가 맡아요</b>
          </h2>
          <p className="cc-lead">2026년에 세운 한국 법인이에요. 상담과 A/S 접수는 OPK 코리아가, 실측과 설치는 OPK 마스터가 맡아요.</p>
        </header>
        <dl className="cc-info">
          {rows.map((r) => (
            <div key={r.k}>
              <dt>
                <Ico d={r.icon} />
                {r.k}
              </dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CoNow() {
  const cards = [
    { k: "01", t: "쇼룸 오픈 소식 받기" /* 08 #22: 지금 할 수 있는 일로 */, d: "파주 쇼룸은 오픈 준비 중이에요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요.", href: "/showroom", label: "쇼룸 안내", img: "/media/start/start-showroom.webp" },
    { k: "02", t: "상담 신청", d: "이름과 연락처만 남기면 영업일 1일 안에 연락드려요. 상담은 무료이고, 서울, 경기, 인천부터 시작해요." /* (가) PH-008 · PH-010 · PH-012 */, href: "/showroom/consult", label: "상담 신청", img: "/media/start/start-consult.webp" },
    { k: "03", t: "우리 집에 맞는 방식 찾기", d: "옆 벽과 문 앞, 바닥 상태를 묻는 세 질문에 답하면 어울리는 방식을 보여 드려요.", href: "/doors#finder", label: "맞는 방식 찾기", img: "/media/start/start-find.webp" },
  ];
  return (
    <section className="cc-sec cc-now" aria-labelledby="cc-now-h">
      <header className="cc-head">
        <p className="cc-k">START TODAY</p>
        <h2 id="cc-now-h">
          <span>지금 할 수 있는</span>
          <b>세 가지</b>
        </h2>
      </header>
      <ul>
        {cards.map((c, i) => (
          <li key={c.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <Link href={c.href}>
              {/* 11-17: 카드마다 내용에 맞는 실사 (Codex · _assets/sources/image-codex/start) */}
              <figure className="cc-now-ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" loading="lazy" />
              </figure>
              <em>{c.k}</em>
              <b>{c.t}</b>
              <p>{c.d}</p>
              <span className="cc-go">
                {c.label} <i aria-hidden="true">→</i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
