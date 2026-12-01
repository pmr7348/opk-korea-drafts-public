"use client";

import Link from "next/link";
import Image from "next/image";
import { BtnInner } from "./SubBtn"; // 11-18 dasom-v2: 버튼은 다솜 btn2 체계
import DatePick from "./DatePick";
import Dropdown from "@/components/g/Dropdown"; // 11-19: 브라우저 기본 select 대신 공통 드롭다운
import { useEffect, useRef, useState } from "react";
import { consultTerms, contact, liveMethods, showroom, SPACE_INFO, SPACES } from "@/content/site";

/**
 * 11-17 상담 신청 개편 (소비자 관점) — 「무엇을 · 언제 · 어떤 문 · 누구에게」 순서로 하나씩 고르고,
 * 오른쪽 「내 신청」 카드가 고른 내용을 바로 보여 줌. 모양: app/(site)/contact-plus.css (ct-)
 * 쿼리: ?purpose= 상담 방법 · ?door= · ?opts= 고른 문 · ?topic= 신청 주제(예: 앱 출시 알림)
 */
const WAYS = [
  // (가) 소요 · 비용은 본사 확인 전 — consultTerms · showroom.terms 값을 그대로 씀 (04-4: 「무료」 글자를 직접 넣지 않고 consultTerms.fee 에서)
  // 05 #5: 쇼룸은 오픈 전이라는 조건을 칩 맨 앞에 (모바일은 카드 설명이 숨겨짐)
  { v: "쇼룸 방문", en: "Showroom", img: "/media/partners/pp-dealer.webp", desc: "8가지 방식을 실제 크기로 열어 보고, 유리와 프레임 샘플을 대 보며 정해요.", meta: [showroom.status, showroom.terms.duration, consultTerms.fee], date: "방문 희망 날짜" },
  // 05 #9: 「원하는 시간대」(입력칸 이름) 대신 담당자 연락 시간 (가) PH-007
  { v: "전화 상담", en: "Call", img: "/media/contact/ct-call.webp", desc: "어떤 문이 맞을지, 대략 얼마인지 먼저 편하게 물어보세요.", meta: [contact.hours, "전화 상담 무료"], date: "통화 희망 날짜" }, // (가) PH-010
  // 05 #6 #7 #8: 이름은 「집 방문 실측」 하나로, 칩은 지역 · 소요 · 비용 (가) PH-008 · PH-064 · PH-011
  { v: "집 방문 실측", en: "Home visit", img: "/media/showroom/sr-homevisit.webp", desc: "설치를 맡는 OPK 마스터가 집에 와서 문 자리를 재고, 유리와 프레임 샘플을 보여 드려요. 실측비는 설치하면 빼 드려요.", meta: ["서울, 경기, 인천", "약 40분", "실측 30,000원"], date: "실측 희망 날짜" },
] as const;
const PURPOSES = WAYS.map((w) => w.v) as string[];
const MEASURE = "집 방문 실측";
const OLD_PURPOSE: Record<string, string> = { "집에서 실측 상담": MEASURE }; // 예전 ?purpose= 주소도 받음
const MEASURE_AREA = "서울, 경기, 인천"; // (가) PH-008 실측 가능 지역
/** 05 #30: 「날짜 미정 / 상관없음」 → 무엇이 상관없는지 */
const whenText = (date: string, time: string) => `${date || "날짜 미정"}${time === "상관없음" ? ", 시간 상관없음" : date ? ` ${time}` : `, ${time}`}`;
/** 05 #38: 완료 화면에 적은 번호를 하이픈 넣어 */
const phoneText = (p: string) => (p.length === 11 ? `${p.slice(0, 3)}-${p.slice(3, 7)}-${p.slice(7)}` : p.length === 10 ? `${p.slice(0, 3)}-${p.slice(3, 6)}-${p.slice(6)}` : p);
import { RETENTION } from "@/content/privacy"; // (가) PH-058 — 처리방침 · 파트너 문의와 같은 값
const TIMES = ["오전", "오후", "상관없음"] as const;
const WHENS = ["한 달 안에", "1~3개월 안에", "이사 / 리모델링 준비 중", "아직 정하지 않았어요"] as const;

// 11-20 QA: 휴대폰 번호 — 숫자 9자리면 무엇이든 통과하던 것(123456789 · 14자리) → 01X 로 시작하는 10~11자리
const phoneOk = (p: string) => /^01[016789]\d{7,8}$/.test(p);
type Snap = { spaces: string[]; method: string; when: string; time: string; name: string; phone: string; agree: boolean };
const EMPTY: Snap = { spaces: [], method: "", when: WHENS[3], time: TIMES[2], name: "", phone: "", agree: false };

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 12.5l4 4 8-9" />
    </svg>
  );
}

export default function ConsultForm() {
  const [door, setDoor] = useState<string>();
  const [opts, setOpts] = useState<string>();
  const [topic, setTopic] = useState<string>();
  const [purpose, setPurpose] = useState<string>(PURPOSES[0]);
  const [date, setDate] = useState("");
  const [method, setMethod] = useState(""); // 11-19: 관심 있는 문 방식(공통 드롭다운)
  const [snap, setSnap] = useState<Snap>(EMPTY);
  const [terms, setTerms] = useState(false);
  const [sent, setSent] = useState<Snap & { purpose: string; date: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);
  // 11-19 05 #35: 앱 출시 알림으로 들어오면 버튼 · 완료 화면을 알림 신청으로 (쇼룸 방문 신청으로 보내지 않게)
  const isAlert = !!topic && topic.includes("출시 알림");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setDoor(q.get("door") ?? undefined);
    setOpts(q.get("opts") ?? undefined);
    setTopic(q.get("topic") ?? undefined);
    const p = q.get("purpose");
    const p2 = p ? (OLD_PURPOSE[p] ?? p) : null;
    if (p2 && PURPOSES.includes(p2)) setPurpose(p2);
  }, []);

  const read = () => {
    if (!form.current) return;
    const f = new FormData(form.current);
    const phone = String(f.get("phone") ?? "").replace(/[^0-9]/g, "");
    setErrors((er) => {
      if (!Object.keys(er).length) return er;
      const n = { ...er };
      if (String(f.get("name") ?? "").trim()) delete n.name;
      if (phoneOk(phone)) delete n.phone;
      if (f.get("agree")) delete n.agree;
      return n;
    });
    setSnap({
      spaces: f.getAll("space").map(String),
      method: String(f.get("method") ?? ""),
      when: String(f.get("when") ?? ""),
      time: String(f.get("time") ?? ""),
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").replace(/[^0-9]/g, ""),
      agree: !!f.get("agree"),
    });
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const er: Record<string, string> = {};
    // 04-15: 오류는 하십시오체 + 무엇이 틀렸는지
    if (!snap.name) er.name = "이름을 적어 주십시오.";
    // 05 #21: 빈칸과 짧은 번호를 나눠 안내
    const rawPhone = String(new FormData(e.currentTarget).get("phone") ?? "").trim();
    if (!rawPhone) er.phone = "휴대폰 번호를 적어 주십시오. 일정 안내를 문자로 보내 드립니다. 예) 010-1234-5678";
    // 11-20 QA: 글자를 넣으면 「빈칸」 문구가 나와 헷갈리던 것 → 숫자 안내, 길이 · 앞자리까지 확인
    else if (/[^0-9\-\s]/.test(rawPhone)) er.phone = "숫자와 - 만 적어 주십시오. 예) 010-1234-5678";
    else if (snap.phone.length < 10) er.phone = "휴대폰 번호가 짧습니다. 끝까지 적었는지 확인해 주십시오. 예) 010-1234-5678";
    else if (!phoneOk(snap.phone)) er.phone = "010 으로 시작하는 10~11자리 휴대폰 번호인지 확인해 주십시오. 예) 010-1234-5678";
    // 11-20 QA: 오류 문구 말투 통일(이름 · 번호와 같은 하십시오체)
    if (!snap.agree) er.agree = "개인정보 수집과 이용에 동의해 주십시오. 동의해야 신청을 보낼 수 있습니다.";
    setErrors(er);
    if (Object.keys(er).length) {
      setTimeout(() => {
        const bad = form.current?.querySelector<HTMLElement>(".invalid");
        bad?.scrollIntoView({ behavior: "smooth", block: "center" });
        // 11-20 QA: 스크롤만 되고 커서는 그대로라 화면 읽기 · 키보드로 어디가 틀렸는지 몰랐던 것 → 첫 오류 칸에 커서
        bad?.querySelector<HTMLElement>("input:not([type=hidden]), textarea")?.focus({ preventScroll: true });
      }, 0);
      return;
    }
    setSent({ ...snap, purpose, date });
    // 11-20 QA: 맨 위(첫 화면)로 올라가 완료 표시가 화면 아래 끝에 걸리던 것 → 완료 블록 머리로
    window.setTimeout(() => {
      const done = document.querySelector<HTMLElement>(".ct-done");
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;
      const y = done ? done.getBoundingClientRect().top + window.scrollY - hh - 24 : 0;
      const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
      if (w.__lenis) w.__lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    }, 60);
  }

  const way = WAYS.find((w) => w.v === purpose) ?? WAYS[0];
  const left = [!snap.name, !phoneOk(snap.phone), !snap.agree].filter(Boolean).length;
  const doorText = door ?? (snap.method || "아직 모르겠어요");

  if (sent)
    return (
      <div className="ct-done" role="status">
        <span className="ct-done-ic">
          <Check />
        </span>
        <p className="pp-k" aria-hidden="true">Request received</p>
        <h2>{isAlert ? "출시 알림 신청을 받았어요" : "상담 신청을 받았어요"}</h2>
        <p className="ct-done-d">
          {isAlert ? (
            <>{sent.name}님, OPK MASTER 앱이 나오면 적어 주신 번호로 문자를 보내 드려요. 상담도 받고 싶다면 <a href="/showroom/consult">상담 신청</a>에서 따로 신청해 주세요.</>
          ) : (
            <>{sent.name}님, <b>{consultTerms.reply}</b> 적어 주신 번호(<span style={{ whiteSpace: "nowrap" }}>{phoneText(sent.phone)}</span>)로 연락드려요. 번호가 틀렸다면 신청서를 한 번 더 보내 주세요. 날짜를 바꾸거나 취소하려면 연락받은 담당자에게 말씀해 주세요.</>
          )}
        </p>
        <dl className="ct-done-sum">
          <div><dt>상담 방법</dt><dd>{sent.purpose}</dd></div>
          <div><dt>희망 일정</dt><dd>{whenText(sent.date, sent.time)}</dd></div>
          <div><dt>문 달 공간</dt><dd>{sent.spaces.length ? sent.spaces.join(" / ") : "상담 때 정해요"}</dd></div>
          <div><dt>관심 있는 문</dt><dd>{door ?? (sent.method || "상담 때 정해요")}</dd></div>
        </dl>
        {!isAlert && <ol className="ct-next">
          <li><em>01</em><b>확인 연락</b><span>{consultTerms.reply} 담당자가 전화나 문자로 연락드려요.</span></li>
          {/* 04-16: 상담 방법마다 다음 안내를 다르게 */}
          <li><em>02</em><b>일정 확정</b><span>{sent.purpose === "쇼룸 방문" ? "쇼룸 오픈 일정을 먼저 알려 드려요. 날짜가 정해지면 쇼룸 주소와 방문 시간을 문자로 보내 드려요." : sent.purpose === "전화 상담" ? "통화할 날짜와 시간을 문자로 알려 드려요." : `OPK 마스터가 방문할 날짜와 시간을 문자로 알려 드려요. 실측비 30,000원은 설치하면 빼 드리고, ${consultTerms.measureCancel}.` /* 05 #36 (가) PH-011 */}</span></li>
          {/* 05 #37: 03 이름 · 준비를 상담 방법마다 */}
          <li><em>03</em><b>{sent.purpose === "쇼룸 방문" ? "쇼룸 상담" : sent.purpose === "전화 상담" ? "전화 상담" : "실측"}</b><span>{sent.purpose === "쇼룸 방문" ? "문 달 곳 사진 2장과 대략 치수를 휴대폰에 담아 오면 상담이 빨라요." : sent.purpose === "전화 상담" ? "문 달 곳의 폭과 높이를 대략 재 두면 통화가 짧아져요." : "OPK 마스터가 직접 재요. 따로 준비할 것은 없어요."}</span></li>
        </ol>}
        <div className="ct-done-acts">
          <Link href="/doors" className="btn2 btn2-fill">
            <BtnInner>그동안 문 둘러보기</BtnInner>
          </Link>
          <Link href="/" className="pp-text">홈으로</Link>
        </div>
      </div>
    );

  return (
    <div className="ct-layout">
      <form ref={form} id="cf-form" className="ct-form" onSubmit={onSubmit} onChange={read} noValidate>
        {/* 04-14: 필수 표시 안내는 폼 위에 한 번 */}
        <p className="ct-reqnote" style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span className="req">*</span>는 꼭 입력해 주세요.
        </p>
        {/* 11-20 QA: 앱 출시 알림으로 오면 상담 방법 · 일정 · 문(01~03)을 빼고 연락처만 — 알림만 받으려는데 쇼룸 방문 신청처럼 보이던 것 */}
        {!isAlert && (<>
        {/* 01 상담 방법 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">01</span>
            <span>
              <b>어떻게 상담할까요?</b>
              <small>편한 방법을 하나 골라 주세요. 연락받을 때 바꿔도 돼요.</small>
            </span>
          </legend>
          <div className="ct-ways">
            {WAYS.map((w) => (
              <label key={w.v} className={`ct-way${purpose === w.v ? " on" : ""}`}>
                <input type="radio" name="purpose" value={w.v} checked={purpose === w.v} onChange={() => setPurpose(w.v)} />
                <figure>
                  <Image src={w.img} alt="" fill sizes="(max-width: 900px) 90vw, 22vw" />
                  <i className="ct-tick"><Check /></i>
                </figure>
                <span className="ct-way-in">
                  <small aria-hidden="true">{w.en}</small>
                  <b>{w.v}</b>
                  <span>{w.desc}</span>
                  <span className="ct-meta">
                    {w.meta.map((m) => (
                      <em key={m}>{m}</em>
                    ))}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 02 일정 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">02</span>
            <span>
              <b>언제가 편하세요?</b>
              {/* 04-6 · 18: 쇼룸은 오픈 전, 실측은 가능 지역 (가) PH-008 */}
              <small>{purpose === "쇼룸 방문" ? "쇼룸은 오픈을 준비하고 있어요. 고른 날짜를 보고 오픈 뒤 가까운 날로 다시 안내드려요. 날짜는 비워 둬도 돼요." : purpose === "전화 상담" ? `고른 날과 시간대를 보고, 통화할 시간을 문자로 알려 드려요. 담당자 연락은 ${contact.hours}이에요.` : `실측은 지금 ${MEASURE_AREA}에서 해요. 고른 날이 어려우면 가까운 날로 다시 여쭤볼게요.`}</small>
            </span>
          </legend>
          <div className="ct-grid">
            <div className="ct-f">
              <label htmlFor="c-date">{way.date}</label>
              <DatePick id="c-date" name="date" onChange={(_, label) => setDate(label)} />
            </div>
            <div className="ct-f">
              <span className="ct-lb" id="c-time-lb">희망 시간대</span>
              <div className="ct-seg" role="radiogroup" aria-labelledby="c-time-lb">
                {TIMES.map((t, i) => (
                  <label key={t}>
                    <input type="radio" name="time" value={t} defaultChecked={i === 2} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </fieldset>

        {/* 03 문 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">03</span>
            <span>
              <b>어떤 문을 생각하세요?</b>
              <small>정해진 게 없어도 괜찮아요. 아는 만큼만 골라 주시면 상담이 빨라져요.</small>
            </span>
          </legend>

          {(door || topic) && (
            <div className="ct-picked">
              <small>{door ? "보고 온 문" : "신청 주제"}</small>
              <b>{door ?? topic}</b>
              {opts && <p>{opts}</p>}
              {door && <input type="hidden" name="door" value={door} />}
              {opts && <input type="hidden" name="opts" value={opts} />}
              {topic && <input type="hidden" name="topic" value={topic} />}
            </div>
          )}

          <div className="ct-f">
            <span className="ct-lb" id="c-space-lb">문을 달 공간 <i>여러 개 골라도 돼요. 목록에 없으면 하고 싶은 말에 적어 주세요.</i></span>
            <div className="ct-spaces" role="group" aria-labelledby="c-space-lb">
              {SPACES.map((s) => (
                <label key={s}>
                  <input type="checkbox" name="space" value={s} />
                  <span>
                    <Image src={`/media/space/${SPACE_INFO[s]?.slug ?? "living"}.webp`} alt="" width={240} height={180} />
                    <b>{s}</b>
                    <i className="ct-tick"><Check /></i>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="ct-grid">
            {!door && (
              <div className="ct-f">
                <label htmlFor="c-method">관심 있는 문 방식</label>
                <Dropdown
                  id="c-method"
                  name="method"
                  value={method}
                  onChange={(v) => {
                    setMethod(v);
                    window.setTimeout(read, 0); // 숨은 값이 바뀐 뒤 요약 다시 읽기
                  }}
                  options={[{ value: "", label: "아직 모르겠어요" }, ...liveMethods.map((m) => ({ value: m.name, label: m.name }))]}
                />
              </div>
            )}
            <div className="ct-f ct-wide">
              <span className="ct-lb" id="c-when-lb">공사 시기</span>
              <div className="ct-chips" role="radiogroup" aria-labelledby="c-when-lb">
                {WHENS.map((w, i) => (
                  <label key={w}>
                    <input type="radio" name="when" value={w} defaultChecked={i === 3} />
                    <span>{w}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="ct-f ct-wide">
              <label htmlFor="c-memo">하고 싶은 말</label>
              <textarea id="c-memo" name="memo" defaultValue={topic ? `${topic} 신청합니다.` : undefined} key={topic ?? ""} placeholder="예) 거실과 주방 사이에 중문을 달고 싶어요. 입구 폭은 약 1,800mm예요." />
            </div>
          </div>
        </fieldset>

        </>)}

        {/* 04 연락처 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">{isAlert ? "01" : "04"}</span>
            <span>
              <b>누구에게 연락드릴까요?</b>
              <small>가입하지 않아도 돼요. 이름과 연락처, 개인정보 동의만 있으면 신청할 수 있어요.</small>
            </span>
          </legend>
          {isAlert && topic && (
            <div className="ct-picked">
              <small>신청 주제</small>
              <b>{topic}</b>
              <input type="hidden" name="topic" value={topic} />
            </div>
          )}
          <div className="ct-grid">
            <div className={`ct-f${errors.name ? " invalid" : ""}`}>
              <label htmlFor="c-name">
                이름<span className="req">*</span>
              </label>
              <input id="c-name" name="name" type="text" autoComplete="name" placeholder="예) 홍길동" aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />
              {errors.name && <p className="err" id="c-name-err">{errors.name}</p>}
            </div>
            <div className={`ct-f${errors.phone ? " invalid" : ""}`}>
              <label htmlFor="c-phone">
                휴대폰 번호<span className="req">*</span><i>일정 안내를 문자로 보내 드려요</i>
              </label>
              <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={13} placeholder="예) 010-1234-5678" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "c-phone-err" : undefined} />
              {errors.phone && <p className="err" id="c-phone-err">{errors.phone}</p>}
            </div>
            <div className="ct-f">
              <label htmlFor="c-region">
                사는 지역<i>시와 구까지만 적어 주세요{purpose === MEASURE && `. 실측은 지금 ${MEASURE_AREA}에서 해요`}</i>
              </label>
              <input id="c-region" name="region" type="text" autoComplete="address-level2" placeholder="예) 서울 마포구" />
            </div>
          </div>

          <div className={`ct-agree${errors.agree ? " invalid" : ""}`}>
            <div className="ct-agree-row">
              <label htmlFor="c-agree">
                <input id="c-agree" name="agree" type="checkbox" aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "c-agree-err" : undefined} />
                <span className="ct-box"><Check /></span>
                <span>
                  개인정보 수집 / 이용 동의<span className="req">*</span>
                </span>
              </label>
              <button type="button" className="ct-more" aria-expanded={terms} onClick={() => setTerms((t) => !t)}>
                {terms ? "접기" : "동의 내용 보기"}
              </button>
            </div>
            {/* 11-19: 늘 그려 두고 높이만 0 → 내용 높이로 부드럽게 열고 닫음 */}
            <div className={`ct-terms-w${terms ? " open" : ""}`} aria-hidden={!terms} inert={!terms}>
              <dl className="ct-terms">
                {/* 04-5: 개인정보처리방침(app/(site)/privacy)과 항목 · 목적 · 기간을 같게 */}
                <div><dt>수집 항목</dt><dd>이름, 연락처, 지역, 상담 방법, 희망 일정, 관심 공간, 문 방식, 공사 시기, 고른 문 구성, 하고 싶은 말 (필수: 이름, 연락처)</dd></div>
                <div><dt>이용 목적</dt><dd>상담 일정 확인과 연락</dd></div>
                <div><dt>보유 기간</dt><dd>상담을 마친 날부터 {RETENTION} 안에 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다.</dd></div>
                <div><dt>동의 거부</dt><dd>필수 항목에 동의하지 않으면 상담 신청을 보낼 수 없습니다. 나머지 항목은 적지 않아도 신청할 수 있습니다. <a href="/privacy" target="_blank" rel="noreferrer">개인정보처리방침 전체 보기 ↗</a></dd></div>
              </dl>
            </div>
            {errors.agree && <p className="err" id="c-agree-err">{errors.agree}</p>}
          </div>
        </fieldset>

      </form>

      {/* 오른쪽 — 내 신청 요약 · 진행 · 쇼룸 */}
      <aside className="ct-side">
        <div className="ct-sum">
          <div className="ct-sum-h">
            <b>내 신청</b>
            <span className={left ? "" : "ok"}>{left ? `필수 ${left}개 남음` : "신청 준비 완료"}</span>
          </div>
          {!isAlert && (<>
          <figure className="ct-sum-img">
            <Image key={way.img} src={way.img} alt="" fill sizes="360px" />
            <figcaption>{purpose}</figcaption>
          </figure>
          <dl>
            <div><dt>일정</dt><dd>{date ? whenText(date, snap.time) : <i>{whenText("", snap.time)}</i>}</dd></div>
            <div><dt>공간</dt><dd>{snap.spaces.length ? snap.spaces.join(" / ") : <i>아직 고르지 않음</i>}</dd></div>
            <div><dt>문</dt><dd>{doorText === "아직 모르겠어요" ? <i>{doorText}</i> : doorText}</dd></div>
            <div><dt>공사 시기</dt><dd>{snap.when}</dd></div>
          </dl>
          </>)}
          <ul className="ct-req">
            {/* 05 #31: 채웠는지를 화면 읽기에서도 */}
            <li className={snap.name ? "ok" : ""}><Check />이름<span className="sr-only">{snap.name ? " 적음" : " 아직"}</span></li>
            <li className={phoneOk(snap.phone) ? "ok" : ""}><Check />휴대폰 번호<span className="sr-only">{phoneOk(snap.phone) ? " 적음" : " 아직"}</span></li>
            <li className={snap.agree ? "ok" : ""}><Check />동의<span className="sr-only">{snap.agree ? " 함" : " 아직"}</span></li>
          </ul>
          {/* 11-19: 보내기 버튼은 오른쪽 요약 카드 안 — 무엇을 보내는지 보면서 누르게 (form 속성으로 왼쪽 신청서와 연결) */}
          <div className="ct-submit ct-sum-go">
            <button type="submit" form="cf-form" className="btn2 btn2-fill">
              <BtnInner>{isAlert ? "출시 알림 신청하기" : `${purpose} 신청하기`}</BtnInner>
            </button>
            {/* 04-4: 실측을 고르면 비용 조건까지 (가) PH-011 */}
            <p>
              {isAlert ? (
                "앱이 나오면 문자로 알려 드려요. 신청만으로 비용이 생기지 않아요."
              ) : (
                <>
                  신청하면 {consultTerms.reply} 담당자가 연락드려요. 신청만으로는 비용이 생기지 않아요.{" "}
                  {/* 11-19 05 #29: 서술어 없이 끝나던 실측 비용 → 문장으로 (가) PH-011 — 실측비 내는 때 · 방법은 장부 확인 */}
                  {purpose === MEASURE && `집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. ${consultTerms.measureCancel}.`}
                </>
              )}
            </p>
          </div>
        </div>

        {!isAlert && <div className="ct-card">
          <b className="ct-card-h">신청하면 이렇게 진행돼요</b>
          <ol className="ct-mini">
            <li><em>01</em><span><b>확인 연락</b>{consultTerms.reply}</span></li>
            <li><em>02</em><span><b>일정 확정</b>{purpose === "쇼룸 방문" ? "오픈 일정과 방문 날짜를 문자로" : "문자로 날짜 안내"}</span></li>
            <li><em>03</em><span><b>{purpose === "전화 상담" ? "전화 상담" : purpose === "쇼룸 방문" ? "쇼룸 상담" : "실측 / 상담"}</b>{purpose === "쇼룸 방문" ? showroom.terms.duration : purpose === "전화 상담" ? "고른 시간대에 통화" : "약 40분, 실측 30,000원" /* (가) PH-064 · PH-011 */}</span></li>
          </ol>
        </div>}

        <div className="ct-card ct-place">
          <b className="ct-card-h">{showroom.name}</b>
          <p>
            {showroom.address} {/* (가) PH-005 필수 확정 */}
          </p>
          {/* 04-2 · 9: 상태 이름 하나(showroom.status) · 쇼룸 운영과 담당자 연락 시간을 나눠 적음 */}
          <p>{showroom.status}</p>
          <p>쇼룸 운영: {showroom.hours}</p>
          {(contact.phone || contact.kakao) && <p>{[contact.phone && `전화 ${contact.phone}`, contact.kakao && `카카오톡 ${contact.kakao}`].filter(Boolean).join(" / ")}</p>}
          <p>담당자 연락: {contact.hours}</p> {/* (가) PH-007 */}
          <a className="pp-text" href={showroom.map} target="_blank" rel="noreferrer">지도 보기 ↗</a>
        </div>
      </aside>
    </div>
  );
}
