"use client";

import Link from "next/link";
import Btn from "@/components/r/Btn";
import { useEffect, useRef, useState } from "react";
import { consultTerms, liveMethods, showroom, showroomFaq } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { MOTION } from "@/content/motion";

/**
 * 11-17: 쇼룸 — 소비자가 망설이는 지점마다 답하는 구간 (제안 1~8).
 * SrChoose(쇼룸 vs 집 방문) · SrDay(방문 당일 60분 타임라인 · 권유 없음) · SrTakeaway(상담 후 받아 가는 것 → 앱)
 * · SrDoors(쇼룸에서 볼 수 있는 문 8가지 · 소재 샘플) · SrBring(챙겨 오면 좋아요 — 실사 위 번호) · SrFaq
 * 모양 = app/(site)/showroom-plus.css. 사진: Codex 생성(_assets/sources/image-codex/showroom2) · 기존 연출 이미지.
 */
const CONSULT = "/showroom/consult";
const enc = encodeURIComponent;

/* ① 쇼룸 vs 집 방문 상담 */
const CHOICES = [
  {
    tag: "직접 열어 보고 싶다면",
    title: "파주 쇼룸 방문",
    img: "/media/generated/showroom-try.webp",
    rows: [
      ["방문", "오픈 뒤 (일정은 신청한 분께 먼저 알려 드려요)"], // 11-19 A: 언제 갈 수 있는지 (가) PH-051
      ["소요", showroom.terms.duration],
      ["볼 수 있는 것", "방식 8가지 실물, 유리와 프레임, 손잡이 샘플"], // (가) PH-065 전시 구성 — 06 #3 같은 이름
      ["비용", consultTerms.fee],
    ],
    fit: ["여러 방식을 비교해 보고 싶은 분", "문 무게와 닫히는 속도를 손으로 확인하고 싶은 분", "가족과 함께 고르고 싶은 분"],
    cta: { label: "쇼룸 방문 신청", href: `${CONSULT}?purpose=${enc("쇼룸 방문")}` }, // 04-11
  },
  {
    tag: "오픈 전에 바로 상담하려면", // 06 #5
    title: "집 방문 실측", // 05 #6: 신청서 · FAQ와 같은 이름
    img: "/media/showroom/sr-homevisit.webp",
    rows: [
      ["지역", "서울, 경기, 인천"], // (가) PH-008 실측 가능 지역
      ["소요", "약 40분"], // (가) PH-064 집 방문 실측 상담 소요
      ["하는 것", "우리 집 치수 재기"], // 06 #6
      ["볼 수 있는 것", "OPK 마스터가 가져가는 유리와 프레임 샘플"],
      ["비용", consultTerms.measure],
    ],
    fit: ["쇼룸 오픈 전에 상담하고 싶은 분", "원하는 방식을 이미 정한 분", "공사 일정이 가까운 분", "쇼룸까지 오기 어려운 분"],
    cta: { label: "집 방문 실측 신청", href: `${CONSULT}?purpose=${enc("집 방문 실측")}` },
  },
];
export function SrChoose() {
  return (
    <div className="srx-choose">
      {CHOICES.map((c, i) => (
        <article key={c.title} className="srx-card" data-rv style={{ ["--d" as string]: `${i * 0.1}s` }}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.img} alt="" loading="lazy" />
            <span className="srx-tag">{c.tag}</span>
            <span className="sg-note">AI 연출 이미지</span>
          </figure>
          <div className="srx-card-in">
            {/* 11-24: 가운데 동그라미 「또는」이 모호하다는 지적 → 두 카드에 「방법 01 / 02」 번호로 둘 중 고르는 구성임을 보임 */}
            <p className="srx-no">방법 {String(i + 1).padStart(2, "0")}</p>
            <h3>{c.title}</h3>
            <dl>
              {c.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="srx-fit-k">이런 분께 맞아요</p>
            <ul className="srx-fit">
              {c.fit.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {/* 11-25 버튼 통일: 글 안 → 문자 한 칸 버튼 → 표준 두 칸 버튼(A, 48px). 첫 카드 채움, 둘째 선 */}
            <Btn href={c.cta.href} look={i ? "line" : "fill"} className="srx-cta">
              {c.cta.label}
            </Btn>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ② 방문 당일 — 왼쪽 고정 사진 · 오른쪽 분 단위 단계 */
export function SrDay() {
  const v = showroom.visit;
  const total = v.reduce((a, b) => a + b.min, 0);
  const [k, setK] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  /* 11-19: 스크롤에 맞춰 — 화면 가운데 줄을 지나는 단계가 지금 단계, 위 60분 막대는 단계 안에서 얼마나 내려왔는지만큼 이어서 채움 */
  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("li[data-step]") ?? []);
    const segs = Array.from(bar.current?.querySelectorAll<HTMLElement>("button") ?? []);
    let raf = 0;
    const tick = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let cur = 0;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        segs[i]?.style.setProperty("--p", p.toFixed(3));
        if (r.top <= mid) cur = i;
      });
      setK(cur);
      // 11-20: 막대가 헤더 밑에 붙어 있는 동안 헤더도 막대와 같은 회색 바탕(html.srx-stuck) — 유리 헤더 + 회색 막대가 두 톤으로 갈라져 보이던 것
      const br = bar.current?.getBoundingClientRect();
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;
      const stuck = !!br && br.top <= hh + 1 && br.bottom > hh + 1 && window.scrollY > 0;
      document.documentElement.classList.toggle("srx-stuck", stuck);
      bar.current?.classList.toggle("is-stuck", stuck);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); document.documentElement.classList.remove("srx-stuck"); };
  }, []);
  let acc = 0;
  const starts = v.map((s) => ((acc += s.min), acc - s.min));
  return (
    <div className="srx-day">
      {/* 60분 막대 — 단계 비율대로 */}
      <div ref={bar} className="srx-bar">
        {v.map((s, i) => (
          <button key={s.title} type="button" className={i === k ? "on" : i < k ? "past" : undefined} style={{ flexGrow: s.min }} onClick={() => list.current?.querySelectorAll("li")[i]?.scrollIntoView({ behavior: "smooth", block: "center" })} aria-current={i === k ? "step" : undefined}>
            <span>{s.title}</span>
            <em>{s.min}분</em>
          </button>
        ))}
        <b className="srx-bar-total">약 {total}분</b>
      </div>
      <div className="srx-day-grid">
        <div className="srx-day-pics" aria-hidden="true">
          {v.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.photo} src={thumb(s.photo)} alt="" loading="lazy" className={i === k ? "on" : undefined} />
          ))}
          <p className="srx-day-clock">
            <b>{starts[k]}–{starts[k] + v[k].min}분</b>, {v[k].title}
          </p>
          <span className="sbx-image-note">AI 연출 이미지</span>
        </div>
        <ol ref={list} className="srx-day-list">
          {v.map((s, i) => (
            <li key={s.title} data-i={i} data-step className={i === k ? "on" : i < k ? "past" : undefined}>
              <p className="srx-day-t">
                {starts[i]}–{starts[i] + s.min}분
              </p>
              <h3>{s.title}</h3>
              <p className="srx-day-d">{s.desc}</p>
            </li>
          ))}
          <li className="srx-calm" data-i={v.length - 1}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-4.5-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.5 12 21 12 21z" />
            </svg>
            <div>
              <b>구매를 권하지 않아요</b>
              <span>둘러보기만 하고 가도 괜찮아요. 실측은 원할 때만 예약해요.</span>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}

/* ③ 상담 후 받아 가는 것 */
const TAKE = [
  { t: "우리 집 예상 가격대", d: "제품값, 시공비, 부가세를 모두 넣은 범위로 알려 드려요." },
  { t: "추천 조합", d: "공간에 맞는 방식, 유리, 프레임 색을 한 장으로 정리해요." },
  { t: "설치 가능 일정", d: "실측부터 설치까지 보통 2~3주쯤 걸려요. 상담 때 우리 집 기준 날짜를 알려 드려요." }, // 06 #15 (가) PH-057
  { t: "상담 내용 정리", d: "고른 것과 가격을 문자로 보내 드려요. 집에서 다시 볼 수 있어요." },
];
export function SrTakeaway() {
  return (
    <div className="srx-take">
      <figure className="srx-take-ph" data-rv>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/care/h-sofa.webp" alt="집에서 휴대폰으로 우리 집 예상 가격대를 다시 확인하는 모습 (사진 속 화면은 2027년 상반기에 나올 앱)" loading="lazy" />
        <figcaption>
          {/* 06 #14: 04번 「문자로」와 맞춤, 사진 속 화면은 출시 전 앱 예시 · 11-20 최종 검수: 출시 시기를 밝힘 (앱으로 지금 결제와 예약을 하는 것처럼 보임) */}
          상담 뒤 문자로 받는 <b>우리 집 예상 가격</b> (사진은 2027년 상반기에 나올 앱 화면이에요)
        </figcaption>
      </figure>
      <div className="srx-take-in">
        <ol>
          {TAKE.map((x, i) => (
            <li key={x.t} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <div>
                <b>{x.t}</b>
                <span>{x.d}</span>
              </div>
            </li>
          ))}
        </ol>
        <Link href="/brand/care" className="srx-app" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/app/opk-master-logo.svg" alt="OPK MASTER" />
          <span>
            {/* 11-19 B: 앱은 출시 전 */}
            <b>OPK MASTER 앱</b>은 2027년 상반기에 나와요. 나오면 실측 예약부터 A/S까지 앱에서 볼 수 있어요.
          </span>
          <i aria-hidden="true">→</i>
        </Link>
      </div>
    </div>
  );
}

/* ④ 쇼룸에서 볼 수 있는 문 · 소재 */
const doorImg = (slug: string) => thumb(slug === "folding" ? "/media/doors-ai/folding-1.webp" : `/media/doors/${slug}-1.jpg`);
// 04-21: 소재 이름은 맞춤 옵션(content options)과 같게 — 샤틴은 처음 한 번 「샤틴(불투명)」
const GLASS = [
  { n: "투명", img: "/media/detail/glass-clear.webp" },
  { n: "샤틴(불투명)", img: "/media/detail/glass-satin.webp" },
  { n: "브론즈", img: "/media/detail/glass-bronze.webp" },
  { n: "플루트", img: "/media/detail/glass-flute.webp" },
  { n: "아트글라스", img: "/media/detail/glass-art.webp" },
];
const FRAME = [
  ["블랙", "#1c1d1c"],
  ["차콜", "#3d3f41"],
  ["다크 브라운", "#4b3b2f"],
  ["실버", "#b8bbbe"],
  ["라이트 그레이", "#d3d4d2"],
  ["샌드 베이지", "#d9ccb6"],
  ["아이보리", "#ece6d5"],
  ["밀크 화이트", "#f6f5f1"],
];
const HANDLE = [
  { n: "일자 손잡이", img: "/media/detail/handle-bar.webp" },
  { n: "매립 손잡이", img: "/media/detail/handle-recessed.webp" },
  { n: "손잡이 없음", img: "/media/detail/handle-none.webp" },
];
/* 11-17: 사진에 마우스를 올리면 3D 모델 문이 열리는 영상(Blender · content/motion.ts MOTION)으로 바뀜.
   11-25(사용자 의견): 터치 기기는 저절로 재생하지 않음 — 실사 사진을 먼저 보고, 사진 왼쪽 아래 ▶ 를 눌러야 재생(■ 로 멈춤).
   디자인 카드(CardMotion)와 같은 버튼 · 자리. 화면 밖으로 나가면 멈춤 */
function DoorCard({ slug, name, alias, how, i }: { slug: string; name: string; alias: string; how: string; i: number }) {
  const mo = MOTION[slug];
  const li = useRef<HTMLLIElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  const start = () => {
    const v = vid.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    li.current?.classList.add("play"); // 11-19: className 을 React 로 바꾸면 등장 효과의 in 클래스가 지워져 카드가 사라짐 → classList 로만
    setPlay(true);
  };
  const stop = () => {
    setPlay(false);
    li.current?.classList.remove("play");
    window.setTimeout(() => vid.current?.pause(), 500);
  };
  const [touch, setTouch] = useState(false);
  const [btnTop, setBtnTop] = useState(0);
  useEffect(() => {
    if (!mo || !li.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mq = window.matchMedia("(hover: none)");
    const fig = li.current.querySelector("figure");
    const place = () => fig && setBtnTop(Math.round(fig.offsetHeight) - 44);
    const sync = () => { setTouch(mq.matches); li.current?.classList.toggle("cm-play-host", mq.matches); if (!mq.matches) stop(); place(); };
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener("resize", place);
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); });
    io.observe(li.current);
    return () => { io.disconnect(); mq.removeEventListener("change", sync); window.removeEventListener("resize", place); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const hoverOnly = (f: () => void) => () => { if (!touch) f(); };
  return (
    <li ref={li} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}>
      <Link href={`/doors/${slug}`} onMouseEnter={hoverOnly(start)} onMouseLeave={hoverOnly(stop)} onFocus={hoverOnly(start)} onBlur={hoverOnly(stop)}>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={doorImg(slug)} alt="" loading="lazy" />
          {mo && <video ref={vid} src={mo.src} poster={mo.poster} muted playsInline preload="none" aria-hidden="true" />}
          <span className="srx-live">전시 예정</span> {/* (가) PH-065 전시 구성 — 06 #16: 오픈 전 */}
          {mo && (
            <span className="srx-3d" aria-hidden="true">
              <i />
              {play ? "열리는 모습" : "3D"}
            </span>
          )}
        </figure>
        <p className="srx-dn">
          <em>{String(i + 1).padStart(2, "0")}</em>
          {name}
        </p>
        <p className="srx-da">
          {/* 06 #17: 제목 바로 아래 별칭 반복 대신 움직임만 */}
          {how}.
        </p>
      </Link>
      {touch && mo && (
        <button
          type="button"
          className={`cm-play${play ? " on" : ""}`}
          style={{ left: 12, top: btnTop }}
          aria-pressed={play}
          aria-label={play ? "3D 열림 멈추고 사진 보기" : `${name} 여는 모습 3D로 보기`}
          onClick={() => (play ? stop() : start())}
        >
          {play ? (
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3h6v6H3z" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2 10 6l-6.5 3.8z" /></svg>
          )}
        </button>
      )}
    </li>
  );
}

export function SrDoors() {
  return (
    <>
      <ul className="srx-doors">
        {liveMethods.map((m, i) => (
          <DoorCard key={m.slug} slug={m.slug} name={m.name} alias={m.alias} how={m.how} i={i} />
        ))}
      </ul>
      <div className="srx-mat" data-rv>
        <div>
          <p className="srx-mk">
            유리 <em>{GLASS.length}</em>
          </p>
          <ul className="srx-glass">
            {GLASS.map((g) => (
              <li key={g.n}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.img} alt="" loading="lazy" />
                <span>{g.n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="srx-mk">
            프레임 색 <em>{FRAME.length}</em>
          </p>
          <ul className="srx-frame">
            {FRAME.map(([n, c]) => (
              <li key={n} title={n}>
                <i style={{ background: c }} />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="srx-mk">
            손잡이 <em>{HANDLE.length}</em>
          </p>
          <ul className="srx-glass srx-handle">
            {HANDLE.map((g) => (
              <li key={g.n}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.img} alt="" loading="lazy" />
                <span>{g.n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/* ⑤ 챙겨 오면 좋아요 — 실사 플랫레이 위 번호 */
const BRING = [
  { t: "집 구조를 알 수 있는 것", d: "평면도나 분양 안내 사진이면 충분해요.", x: 24, y: 56 },
  { t: "문 달 곳 사진 2장", d: "정면 하나, 옆에서 하나. 천장과 바닥이 보이게요.", x: 50, y: 60 },
  { t: "대략 치수", d: "벽과 벽 사이 폭과 바닥에서 천장까지 높이를 적어 오세요.", x: 50, y: 17 },
  { t: "이사 날짜와 마음에 드는 사진", d: "이사 날짜는 메모로, 마음에 드는 문 사진은 휴대폰에 담아 오세요.", x: 72, y: 77 },
];
export function SrBring() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="srx-bring">
      <figure className="srx-flat" data-rv>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/showroom/sr-flatlay.webp" alt="평면도와 줄자, 휴대폰, 메모, 유리 샘플과 프레임 샘플이 놓인 테이블" loading="lazy" />
        {BRING.map((b, i) => (
          <button key={b.t} type="button" className={`srx-pin${on === i ? " on" : ""}`} style={{ left: `${b.x}%`, top: `${b.y}%` }} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)} aria-label={b.t}>
            {i + 1}
          </button>
        ))}
        <span className="srx-flat-note">사진 속 유리와 프레임 샘플은 챙기지 않아도 돼요</span>
      </figure>
      <div className="srx-bring-in">
        <ol>
          {BRING.map((b, i) => (
            <li key={b.t} className={on === i ? "on" : undefined} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}>
              <em>{i + 1}</em>
              <div>
                <b>{b.t}</b>
                <span>{b.d}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="srx-bring-plus">
          <b>함께 정할 가족과 오면</b> 한 번에 정하기 쉬워요. 치수는 실측 때 OPK 마스터가 다시 재요.
        </p>
      </div>
    </div>
  );
}

/* ⑥ 자주 묻는 질문 */
export function SrFaq() {
  return (
    <div className="srx-faq">
      {showroomFaq.map((f, i) => (
        <details key={f.q} data-rv style={{ ["--d" as string]: `${i * 0.04}s` }}>
          <summary>
            <em>Q</em>
            <span>{f.q}</span>
            <i aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
