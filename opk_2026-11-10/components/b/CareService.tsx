"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/**
 * 11-17 (3): 끝까지 책임 = OPK MASTER 앱 서비스 소개 — 실사 · 앱 화면 중심 (레퍼런스 see-for-yourself.com).
 * 밝은 바탕 · 얇은 큰 글자 · 실사 사진 · 고정된 휴대폰 안에서 바뀌는 실제 앱 화면.
 * 01 첫 화면(단계 사진 타일 → 휴대폰이 올라오고 → 뒤로 우리 집이 펼쳐짐) · 02 공감 문장 + 큰 사진
 * · 03 세 가지 약속 + 숫자 · 04 어두운 장: 앱 따라가 보기(손에 든 휴대폰 실사) · 05 기사님 · 마무리 콜라주.
 * 앱 화면 = opk-master 프로토타입 캡처 (public/media/app). 금액 · 기한 = 앱 PRD 「가 값」.
 */
const ALERT = "/showroom/consult?topic=OPK%20MASTER%20%EC%95%B1%20%EC%B6%9C%EC%8B%9C%20%EC%95%8C%EB%A6%BC";
const IMG = "/media/care";

function usePin<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const s = ref.current;
    if (!s) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = s.getBoundingClientRect();
      const span = Math.max(1, s.offsetHeight - window.innerHeight);
      s.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / span)).toFixed(4));
      // 화면에 들어와서 나갈 때까지 0~1
      s.style.setProperty("--v", Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height))).toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return ref;
}

/* 실제 앱 화면을 담는 휴대폰 틀 — 화면 여러 장이면 --p 구간마다 교차 */
function Phone({ screens, className = "", label = "OPK MASTER 앱 화면 예시" }: { screens: string[]; className?: string; label?: string }) {
  return (
    <div className={`sv-phone ${className}`} role="img" aria-label={label}>{/* 09 #20 */}
      <div className="sv-scr">
        {screens.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={`/media/app/${s}.webp`} alt="" style={{ ["--k" as string]: i }} />
        ))}
      </div>
      <i className="sv-island" />
    </div>
  );
}

/* 01 — 첫 화면 */
const TILES = [
  { k: "가격", img: `${IMG}/h-sofa.webp` },
  { k: "실측", img: "/media/consult/prep-measure.webp" },
  { k: "견적", img: "/media/consult/prep-consult.webp" },
  { k: "시공", img: "/media/generated/care-install.webp" },
  { k: "완료", img: `${IMG}/p-after.webp` },
  { k: "A/S", img: `${IMG}/t-as.webp` },
];
// 11-19: 앱은 출시 전 — 첫 화면 배지에 「2027년 상반기 출시 예정」을 한 번만 두고, 줄마다 「출시하면」은 뺌
const HERO_STEPS = [
  { t: "가격은 1분 만에", d: "로그인 없이 몇 가지만 고르면 예상 가격대가 나와요." },
  { t: "진행은 알림으로", d: "실측, 견적, 시공 일정이 바뀌면 알림으로 알려 드려요." }, // 09 #2: 제목과 맞춤
  { t: "누가 오는지 미리", d: "방문할 OPK 마스터의 이름과 사진, 후기를 미리 봐요." },
];
export function SvHero() {
  const ref = usePin<HTMLElement>();
  return (
    <section ref={ref} className="sv-hero" aria-labelledby="sv-hero-h">
      <div className="sv-stage">
        <div className="sv-hero-head">
          {/* 11-19: 첫 화면 = 사이트 구간 머리 틀 — 초록 영문 라벨 → 제목 40 · 600 → 설명 18 · #555 → 출시 상태(깜빡이는 초록 점, 쇼룸 예약 상태와 같음) */}
          <p className="sv-hero-k">OPK CARE</p>
          <h1 id="sv-hero-h">
            가격 확인부터 A/S 접수까지
            <br />
            앱 하나로
          </h1>
          <p className="sv-hero-d">실측 예약, 진행 확인, 견적, 완료 확인, A/S까지 문을 단 뒤에도 같은 앱에서 이어져요. 아래 화면은 앱 예시예요.</p> {/* (가) PH-018 */}
          <p className="subh-status sv-hero-status">OPK MASTER 앱 / 2027년 상반기 출시 예정</p> {/* (가) PH-055 */}
        </div>

        <ul className="sv-tiles" aria-hidden="true">
          {TILES.map((t, i) => (
            <li key={t.k} style={{ ["--i" as string]: i }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt="" />
              <Badge>
                <em>{String(i + 1).padStart(2, "0")}</em> {t.k}
              </Badge>
            </li>
          ))}
        </ul>

        {/* 휴대폰 뒤로 펼쳐지는 우리 집 */}
        <div className="sv-room" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/space/living.webp" alt="" />
        </div>

        <ol className="sv-hero-steps">
          {HERO_STEPS.map((s, i) => (
            <li key={s.t} style={{ ["--k" as string]: i }}>
              <b>{s.t}</b>
              <span>{s.d}</span>
            </li>
          ))}
        </ol>

        <Phone screens={["home", "estimate", "status", "scheduled"]} className="sv-hero-phone" />

        <div className="sv-hero-cta">
          <Link href={ALERT} className="sv-btn">
            출시 알림 신청 <i aria-hidden="true">→</i>
          </Link>
          <p className="sv-alert-note">상담 신청서로 이동해요. 이름과 연락처만 적으면 돼요. 출시하면 문자로 알려 드려요.</p>
        </div>
        <p className="sv-scroll" aria-hidden="true">
          아래로 내려 보기
        </p>
      </div>
    </section>
  );
}

/* 02 — 공감 문장 (글자가 차오름) + 큰 사진 */
const WORDS = "문 하나 다는데 전화는 열 번. 얼마인지, 언제 오는지, 누가 오는지 몰라서. OPK MASTER 앱은 가격과 일정, 방문할 사람을 우리 집 문 하나에 맞춰 한 화면에 보여 드려요.".split(" "); // 09 #10: 출시 전이라 「모았어요」 대신
export function SvStatement() {
  const ref = usePin<HTMLElement>();
  return (
    <section ref={ref} className="sv-state" aria-label="왜 앱인가요">
      <div className="sv-w">
        <p className="sv-eyebrow">왜 앱인가요</p>
        <p className="sv-fill">
          {WORDS.map((w, i) => (
            <span key={i} style={{ ["--t" as string]: (i / WORDS.length).toFixed(3) }}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
      <figure className="sv-wide">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/p-couple.webp`} alt="거실 소파에서 함께 휴대폰으로 중문 진행 상황을 보는 부부" loading="lazy" />
        <Link href={ALERT} className="sv-float" aria-label="OPK MASTER 앱 출시 알림 신청">
          <span>
            실측 일정도 A/S 접수도
            <br />
            휴대폰에서 봐요
          </span>
          <b>
            출시 알림 신청 <i aria-hidden="true">→</i>
          </b>
          <Phone screens={["home"]} className="sv-float-phone" />
        </Link>
      </figure>
    </section>
  );
}

/* 03 — 세 가지 약속 + 숫자 (11-17: 사진 = 손에 든 휴대폰 실사 + 실제 앱 화면 — 예상 가격 · 배정 기사님 · 시공 전후 기록) */
const PROMISES = [
  { t: "가격이 먼저 보여요", d: "상담 전화를 기다리지 않아도 제품값과 시공비, 부가세가 들어간 예상 가격대를 먼저 봐요.", img: `${IMG}/t-price.webp` },
  { t: "누가 오는지 알아요", d: "OPK 마스터(OPK 교육을 마친 시공 기사)만 배정돼요. 방문 전에 이름과 사진, 후기를 확인해요.", img: `${IMG}/t-who.webp` },
  { t: "끝나도 기록이 남아요", d: "설치한 OPK 마스터와 제품, 시공 사진이 앱에 남아요.", img: `${IMG}/t-record.webp` },
];
const STATS = [
  { v: "1", u: "분", k: "예상 가격 확인", d: "로그인 없이" },
  { v: "3", u: "개", k: "희망 실측 날짜", d: "고르면 OPK 마스터가 하나로 정해요" },
  { v: "7", u: "일", k: "설치 뒤 확인 기간", d: "지나면 자동으로 완료돼요. 문제를 접수하면 멈춰요" }, // (가) PH-066
  { v: "5", u: "년", k: "부품 보증", d: "설치한 날부터 무상" }, // 09 #15 (가) PH-014 careTerms.warranty
];
export function SvPromise() {
  return (
    <section className="sv-promise" aria-labelledby="sv-promise-h">
      <div className="sv-w">
        <h2 id="sv-promise-h" className="sv-h2">
          앱에서 먼저 알 수 있는
          <br />
          세 가지
        </h2>
        <ul className="sv-trio">
          {PROMISES.map((p, i) => (
            <li key={p.t} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt="" loading="lazy" />
              </figure>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
        <ul className="sv-stats">
          {STATS.map((s) => (
            <li key={s.k} data-rv>
              <b>
                {s.v}
                <em>{s.u}</em>
              </b>
              <span>{s.k}</span>
              <small>{s.d}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 04 — 어두운 장: 앱 따라가 보기 (손에 든 휴대폰 실사, 화면 = 실제 앱) */
const STEPS = [
  { k: "실측 예약", t: "희망 날짜를 3개까지 남겨요", d: "집 방문 실측은 30,000원이에요. 설치하면 최종 금액에서 빼 드려요. 방문 전날까지 취소하면 전액 돌려드려요.", img: `${IMG}/h-book.webp` }, // 09 #17 #37 — 실측비를 내는 때는 (가) 확인 뒤. (가) PH-011 consultTerms.measure · measureCancel 과 같은 값 // 11-17: 화면 = 실측 예약 결제(희망 일시 · 실측비) — 예전엔 예상 가격 화면이라 내용과 안 맞았음
  { k: "진행 확인", t: "지금 상태와 내 할 일이 한 장에", d: "OPK 마스터를 찾는 중인지, 방문 날짜가 정해졌는지 지금 단계를 보여 줘요. 알림을 누르면 이 화면이 열려요.", img: `${IMG}/h-night.webp` },
  { k: "견적", t: "실제 치수와 사진, 금액 내역까지", d: "제품값, 시공비, 추가 작업, 실측비 차감을 줄마다 보여 드려요. 진행하지 않으려면 [이번엔 진행하지 않을게요]를 누르면 돼요.", img: `${IMG}/h-entrance.webp` },
  { k: "완료 확인", t: "시공 전후 사진으로 확인해요", d: "시공 전후 사진을 보고 [문제없어요]나 [문제가 있어요]를 눌러요. 7일 안에 누르지 않으면 완료로 처리돼요. 두 버튼은 크기가 같아 잘못 누르기 어려워요.", img: `${IMG}/p-after.webp`, screen: "done" },
  { k: "A/S", t: "문제가 생기면 사진 한 장", d: "설치한 OPK 마스터와 우리 집 문 정보가 남아 있어요. 처음부터 다시 설명하지 않아도 돼요.", img: `${IMG}/t-as.webp`, screen: "as" },
];
export function SvSteps() {
  return (
    <section className="sv-steps" aria-labelledby="sv-steps-h">
      <div className="sv-w">
        <p className="sv-eyebrow">앱 따라가 보기</p>
        <h2 id="sv-steps-h" className="sv-h2">
          실측 예약부터 A/S까지
          <br />
          앱에서 보는 다섯 화면
        </h2>
        <p className="sv-fine">앱 화면 예시예요. 금액과 기간은 집마다 달라요.</p> {/* 11-19 B: 금액보다 먼저 (가) PH-018 */}
        <ol className="sv-list">
          {STEPS.map((s, i) => (
            <li key={s.k} data-rv className={i % 2 ? "r" : ""}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" />
                {s.screen && <Phone screens={[s.screen]} className="sv-mini" label={`OPK MASTER 앱 화면 예시: ${s.k}`} />}
              </figure>
              <div>
                <span>
                  {String(i + 1).padStart(2, "0")} <em>{s.k}</em>
                </span>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="sv-fine">앱 화면 예시예요. 금액과 기간은 집마다 달라요.</p> {/* (가) PH-018 */}
      </div>
    </section>
  );
}

/* 05 — OPK 마스터 */
export function SvMaster() {
  return (
    <section className="sv-master" aria-labelledby="sv-master-h">
      <div className="sv-w sv-mgrid">
        <figure data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/p-master.webp`} alt="현관에서 휴대폰으로 방문 일정을 확인하는 OPK 마스터" loading="lazy" />
          <div className="sv-mcard">
            <span className="sv-face" />
            <div>
              <b>
                김도현 OPK 마스터 <em>교육 이수</em>
              </b>
              <small>★ 4.9 / 후기 38개</small>
            </div>
          </div>
          {/* (가) PH-018 범위 — 예시 카드 */}
          <figcaption className="sv-fine">예시 카드예요. 이름과 평점은 실제 OPK 마스터 정보가 아니에요.</figcaption>
        </figure>
        <div className="sv-mtext">
          <p className="sv-eyebrow">OPK 마스터</p>
          <h2 id="sv-master-h" className="sv-h2">
            설치부터 A/S까지
            <br />
            OPK 마스터가 맡아요
          </h2>
          <ul>
            <li data-rv>
              <b>방문 전에 미리 봐요</b>
              <span>이름과 사진, 후기를 앱에서 먼저 보여 드려요.</span>
            </li>
            <li data-rv>
              <b>내 번호는 그대로</b>
              <span>OPK 마스터와 통화해도 안심번호로 연결돼요. 내 번호는 드러나지 않아요.</span>
            </li>
            <li data-rv>
              <b>A/S는 설치한 OPK 마스터가 먼저</b>
              <span>A/S를 접수하면 우리 집 문을 단 OPK 마스터가 먼저 연락드려요.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 마무리 — 사진 콜라주 가운데 헤드라인 */
const COLLAGE = [
  { img: `${IMG}/p-couple.webp`, c: "a" },
  { img: `${IMG}/h-entrance.webp`, c: "b" },
  { img: "/media/generated/care-install.webp", c: "c" },
  { img: `${IMG}/p-after.webp`, c: "d" },
  { img: "/media/consult/prep-measure.webp", c: "e" },
  { img: `${IMG}/p-handover.webp`, c: "f" },
];
export function SvEnd() {
  const ref = usePin<HTMLElement>();
  return (
    <section ref={ref} className="sv-end" aria-labelledby="sv-end-h">
      <div className="sv-collage" aria-hidden="true">
        {COLLAGE.map((c) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={c.c} src={c.img} alt="" className={c.c} loading="lazy" />
        ))}
      </div>
      <div className="sv-end-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="sv-end-logo" src="/media/app/opk-master-logo.svg" alt="OPK MASTER" />
        <h2 id="sv-end-h">
          문은 한 번 달지만,
          <br />
          책임은 끝까지.
        </h2>
        <p>앱은 2027년 상반기에 나와요. 상담 신청은 지금 이 사이트에서 받아요.</p> {/* (가) PH-055 앱 출시 시기 — 09 #34: 바로 위 FAQ와 같은 문장 반복 뺌 */}
        <div className="sv-end-cta">
          <Link href={ALERT} className="sv-btn">
            출시 알림 신청 <i aria-hidden="true">→</i>
          </Link>
          <Link href="/showroom/consult" className="sv-link">
            상담 신청
          </Link>
        </div>
      </div>
    </section>
  );
}
