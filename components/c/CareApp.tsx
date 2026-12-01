import { SubSecHead } from "@/components/site/sub";
import { thumb } from "@/components/site/thumb";

/**
 * 11-23 기획(dasom-v2) 「끝까지 책임」 OPK MASTER 앱 구간을 v3 결로.
 * 앱 화면 = opk-master 프로토타입 캡처(media/app), 사진 = 기획 Codex 연출(media/care) — 「AI 연출 이미지」 · 「앱 화면 예시」 표시
 */
const IMG = "/media/care";

/** 휴대폰 틀 안 앱 화면 */
export function AppPhone({ screen, label = "OPK MASTER 앱 화면 예시", className = "" }: { screen: string; label?: string; className?: string }) {
  return (
    <div className={`ca-phone ${className}`} role="img" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/media/app/${screen}.webp`} alt="" loading="lazy" />
    </div>
  );
}

const STEPS = [
  { k: "실측 예약", t: "희망 날짜를 3개까지 남겨요", d: "집 방문 실측은 30,000원이에요. 설치하면 최종 금액에서 빼 드려요. 방문 전날까지 취소하면 전액 돌려드려요.", img: `${IMG}/h-book.webp`, screen: "scheduled" } /* (가) PH-011 */,
  { k: "진행 확인", t: "지금 상태와 내 할 일이 한 장에", d: "OPK 마스터를 찾는 중인지, 방문 날짜가 정해졌는지 지금 단계를 보여 줘요. 알림을 누르면 이 화면이 열려요.", img: `${IMG}/h-night.webp`, screen: "status" },
  { k: "견적", t: "실제 치수와 사진, 금액 내역까지", d: "제품값, 시공비, 추가 작업, 실측비 차감을 줄마다 보여 드려요. 진행하지 않으려면 [이번엔 진행하지 않을게요]를 누르면 돼요.", img: `${IMG}/h-entrance.webp`, screen: "quote" },
  { k: "완료 확인", t: "시공 전후 사진으로 확인해요", d: "시공 전후 사진을 보고 [문제없어요]나 [문제가 있어요]를 눌러요. 7일 안에 누르지 않으면 완료로 처리돼요.", img: `${IMG}/p-after.webp`, screen: "done" } /* (가) PH-066 */,
  { k: "A/S", t: "문제가 생기면 사진 한 장", d: "설치한 OPK 마스터와 우리 집 문 정보가 남아 있어요. 처음부터 다시 설명하지 않아도 돼요.", img: `${IMG}/t-as.webp`, screen: "as" },
];

/** 실측 예약부터 A/S까지 — 한 줄씩: 연출 사진(2칸, 사진 속 휴대폰이 앱 화면) | 번호 · 제목 · 설명(2칸) */
export function CareSteps() {
  return (
    <section className="sg-sec ca-steps">
      <SubSecHead title={<>실측 예약부터 A/S까지<br />앱에서 보는 다섯 화면</>} note="앱 화면 예시예요. 금액과 기간은 집마다 달라요." />
      <ol className="g4 ca-step-list">
        {STEPS.map((s, i) => (
          <li key={s.k} data-rv>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(s.img)} alt="" loading="lazy" />
              <figcaption className="sg-note">AI 연출 이미지</figcaption>
            </figure>
            <p className="ca-step-k">
              <em>{String(i + 1).padStart(2, "0")}</em>
              {s.k}
            </p>
            <h3>{s.t}</h3>
            <p className="ca-step-d">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** 보증서 한 장 */
export function CareCert({ rows, note }: { rows: { k: string; v: string }[]; note: string }) {
  return (
    <section className="sg-sec ca-cert">
      <SubSecHead title="보증서에 적어 드려요" note={note} />
      <div className="g4 ca-cert-in">
        <div className="ca-cert-card" data-rv>
          <p className="ca-cert-top">
            <span>WARRANTY</span>
            <b>보증서</b>
          </p>
          <dl>
            {rows.map((r) => (
              <div key={r.k}>
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="ca-cert-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(`${IMG}/p-handover.webp`)} alt="설치를 마치고 보증서를 건네는 모습" loading="lazy" />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
        </figure>
      </div>
    </section>
  );
}

/** 자주 묻는 질문 — 방식 상세와 같은 틀(.mg-faq) */
export function CareFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="px-sec mg-faq">
      <SubSecHead title="자주 묻는 질문" />
      <div>
        {items.map((f) => (
          <details key={f.q}>
            <summary>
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
