"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TextField, TextFieldInput, TextFieldTextarea } from "seed-design/ui/text-field";
import { Chip } from "seed-design/ui/chip";
import { Checkbox } from "seed-design/ui/checkbox";
import { Callout } from "seed-design/ui/callout";
import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";
import { TwoWeekDatePicker } from "seed-design/ui/date-picker";
import { dateOnOrAfter, type DatePickerDate } from "@seed-design/react";
import { focusFirstError, phoneError, scrollToEl, sendInquiry } from "@/components/site/formScroll";
import { consultTerms, contact, liveMethods, showroom, SPACES } from "@/content/site";
import Btn from "@/components/r/Btn";

/**
 * 상담 신청서 — 11-23 기획(dasom-v2) 「무엇을 · 언제 · 어떤 문 · 누구에게」 4단계 + 오른쪽 「내 신청」 요약을 v3 결 · SEED 부품으로.
 * 쿼리: ?purpose= 상담 방법 · ?door= · ?opts= 고른 문 · ?topic= 신청 주제(예: OPK MASTER 앱 출시 알림)
 * 값(소요 · 비용 · 지역)은 가 데이터 — consultTerms · showroom.terms (PH-008 · PH-010 · PH-011 · PH-064)
 */
const MEASURE = "집 방문 실측";
const MEASURE_AREA = "서울, 경기, 인천"; // (가) PH-008
const WAYS = [
  { v: "쇼룸 방문", en: "Showroom", img: "/media/partners/pp-dealer.webp", desc: "8가지 방식을 실제 크기로 열어 보고, 유리와 프레임 샘플을 대 보며 정해요.", meta: [showroom.status, showroom.terms.duration, consultTerms.fee], date: "방문 희망 날짜" },
  { v: "전화 상담", en: "Call", img: "/media/contact/ct-call.webp", desc: "어떤 문이 맞을지, 대략 얼마인지 먼저 편하게 물어보세요.", meta: [contact.hours, "전화 상담 무료"], date: "통화 희망 날짜" },
  { v: MEASURE, en: "Home visit", img: "/media/showroom/sr-homevisit.webp", desc: "설치를 맡는 OPK 마스터가 집에 와서 문 자리를 재고, 유리와 프레임 샘플을 보여 드려요. 실측비는 설치하면 빼 드려요.", meta: [MEASURE_AREA, "약 40분", "실측 30,000원"], date: "실측 희망 날짜" },
] as const;
const PURPOSES = WAYS.map((w) => w.v) as string[];
const OLD_PURPOSE: Record<string, string> = { "집에서 실측 상담": MEASURE, "방문 상담(실측)": MEASURE };
const TIMES = ["오전", "오후", "상관없음"] as const;
const WHENS = ["한 달 안에", "1~3개월 안에", "이사 / 리모델링 준비 중", "아직 정하지 않았어요"] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const dateText = (d?: DatePickerDate) => (d ? `${d.month}월 ${d.day}일` : "");
const whenText = (date: string, time: string) => `${date || "날짜 미정"}${time === "상관없음" ? ", 시간 상관없음" : `, ${time}`}`;
const phoneText = (p: string) => (p.length === 11 ? `${p.slice(0, 3)}-${p.slice(3, 7)}-${p.slice(7)}` : p.length === 10 ? `${p.slice(0, 3)}-${p.slice(3, 6)}-${p.slice(6)}` : p);

type Snap = { spaces: string[]; method: string; when: string; time: string; name: string; phone: string; agree: boolean };
const EMPTY: Snap = { spaces: [], method: "", when: WHENS[3], time: TIMES[2], name: "", phone: "", agree: false };

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);

export default function ConsultSteps({ door: door0, opts: opts0 }: { door?: string; opts?: string }) {
  const [door, setDoor] = useState(door0);
  const [opts, setOpts] = useState(opts0);
  const [topic, setTopic] = useState<string>();
  const [purpose, setPurpose] = useState<string>(PURPOSES[0]);
  const [date, setDate] = useState<DatePickerDate>();
  const [time, setTime] = useState<string>(TIMES[2]);
  const [when, setWhen] = useState<string>(WHENS[3]);
  const [snap, setSnap] = useState<Snap>(EMPTY);
  const [terms, setTerms] = useState(false);
  const [sent, setSent] = useState<(Snap & { purpose: string; date: string; ticket: string }) | null>(null);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tries, setTries] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const isAlert = !!topic && topic.includes("출시 알림");
  const now = new Date();
  const today: DatePickerDate = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("door")) setDoor(q.get("door")!);
    if (q.get("opts")) setOpts(q.get("opts")!);
    setTopic(q.get("topic") ?? undefined);
    const p = q.get("purpose");
    const p2 = p ? (OLD_PURPOSE[p] ?? p) : null;
    if (p2 && PURPOSES.includes(p2)) setPurpose(p2);
  }, []);
  useEffect(() => {
    if (tries) focusFirstError(form.current);
  }, [tries]);
  useEffect(() => {
    if (sent) scrollToEl(done.current, 40);
  }, [sent]);

  const read = () => {
    if (!form.current) return;
    const f = new FormData(form.current);
    const s: Snap = {
      spaces: f.getAll("space").map(String),
      method: String(f.get("method") ?? ""),
      when,
      time,
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").replace(/[^0-9]/g, ""),
      agree: !!f.get("agree"),
    };
    setSnap(s);
    if (Object.keys(errors).length) {
      const n = { ...errors };
      if (s.name) delete n.name;
      if (!phoneError(String(f.get("phone") ?? ""))) delete n.phone;
      if (s.agree) delete n.agree;
      setErrors(n);
    }
  };
  useEffect(read, [when, time]); // eslint-disable-line react-hooks/exhaustive-deps

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!String(f.get("name") ?? "").trim()) er.name = "이름을 적어 주세요.";
    const pe = phoneError(String(f.get("phone") ?? ""));
    if (pe) er.phone = pe;
    if (!f.get("agree")) er.agree = "개인정보 수집과 이용에 동의해 주세요. 동의해야 신청을 보낼 수 있어요.";
    setErrors(er);
    if (Object.keys(er).length) return setTries((n) => n + 1);
    setSending(true);
    const ticket = await sendInquiry("consult", e.currentTarget);
    setSending(false);
    setSent({ ...snap, purpose, date: dateText(date), ticket });
  }

  const way = WAYS.find((w) => w.v === purpose) ?? WAYS[0];
  const left = [!snap.name, snap.phone.length < 9, !snap.agree].filter(Boolean).length;
  const doorText = door ?? (snap.method || "");
  const errCount = Object.keys(errors).length;

  if (sent)
    return (
      <div className="ct-done" role="status" ref={done}>
        <span className="ct-done-ic">
          <Check />
        </span>
        <h2>{isAlert ? "출시 알림 신청을 받았어요" : "상담 신청을 받았어요"}</h2>
        <p className="ct-done-d">
          {sent.ticket && <b className="cf-ticket">접수 번호 {sent.ticket}</b>}
          {isAlert ? (
            <>{sent.name}님, OPK MASTER 앱이 나오면 적어 주신 번호로 문자를 보내 드려요. 상담도 받고 싶다면 상담 신청에서 따로 신청해 주세요.</>
          ) : (
            <>
              {sent.name}님, <b>{consultTerms.reply}</b> 적어 주신 번호({phoneText(sent.phone)})로 연락드려요. 날짜를 바꾸거나 취소하려면 연락받은 담당자에게 말씀해 주세요.
            </>
          )}
        </p>
        <dl className="ct-done-sum">
          <div><dt>상담 방법</dt><dd>{sent.purpose}</dd></div>
          <div><dt>희망 일정</dt><dd>{whenText(sent.date, sent.time)}</dd></div>
          <div><dt>문 달 공간</dt><dd>{sent.spaces.length ? sent.spaces.join(" / ") : "상담 때 정해요"}</dd></div>
          <div><dt>관심 있는 문</dt><dd>{door ?? (sent.method || "상담 때 정해요")}</dd></div>
        </dl>
        {!isAlert && (
          <ol className="ct-next">
            <li><em>01</em><b>확인 연락</b><span>{consultTerms.reply} 담당자가 전화나 문자로 연락드려요.</span></li>
            <li><em>02</em><b>일정 확정</b><span>{sent.purpose === "쇼룸 방문" ? "쇼룸 오픈 일정을 먼저 알려 드려요. 날짜가 정해지면 쇼룸 주소와 방문 시간을 문자로 보내 드려요." : sent.purpose === MEASURE ? "실측 날짜와 방문할 OPK 마스터를 문자로 알려 드려요." : "통화할 시간을 정해 담당자가 전화드려요."}</span></li>
            <li><em>03</em><b>{sent.purpose === "쇼룸 방문" ? "쇼룸 상담" : sent.purpose === MEASURE ? "실측" : "전화 상담"}</b><span>{sent.purpose === MEASURE ? "문 달 곳 주변을 비워 두면 실측이 빨라져요." : "문 달 곳 사진 2장과 대략 치수를 휴대폰에 담아 두면 상담이 빨라져요."}</span></li>
          </ol>
        )}
        <div className="ct-done-acts">
          <Btn href="/doors" look="fill">그동안 문 둘러보기</Btn>
          <Link href="/" className="ct-text">홈으로</Link>
        </div>
      </div>
    );

  return (
    <div className="g4 ct-layout">
      <form ref={form} id="cf-form" className="ct-form opk-form" onSubmit={onSubmit} onChange={read} noValidate>
        <p className="ct-reqnote">
          <span className="req">*</span>는 꼭 입력해 주세요.
        </p>
        {topic && <input type="hidden" name="topic" value={topic} />}

        {/* 01 상담 방법 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">01</span>
            <b>어떻게 상담할까요?</b>
            <small>편한 방법을 하나 골라 주세요. 연락받을 때 바꿔도 돼요.</small>
          </legend>
          <div className="ct-ways" role="radiogroup" aria-label="상담 방법">
            {WAYS.map((w) => (
              <label key={w.v} className={`ct-way${purpose === w.v ? " on" : ""}`}>
                <input type="radio" name="purpose" value={w.v} checked={purpose === w.v} onChange={() => setPurpose(w.v)} />
                <span className="ct-way-ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.img} alt="" loading="lazy" />
                  <i className="ct-tick"><Check /></i>
                </span>
                <span className="ct-way-in">
                  <span className="ct-way-en">{w.en}</span>
                  <b>{w.v}</b>
                  <span className="ct-way-d">{w.desc}</span>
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
            <b>언제가 편하세요?</b>
            <small>
              {purpose === "쇼룸 방문"
                ? "쇼룸은 오픈을 준비하고 있어요. 고른 날짜를 보고 오픈 뒤 가까운 날로 다시 안내드려요. 날짜는 비워 둬도 돼요."
                : purpose === MEASURE
                  ? `실측은 지금 ${MEASURE_AREA}에서 해요. 고른 날짜를 보고 OPK 마스터 일정에 맞춰 다시 안내드려요.`
                  : "고른 날짜와 시간대에 맞춰 담당자가 전화드려요. 날짜는 비워 둬도 돼요."}
            </small>
          </legend>
          <div className="ct-f">
            <p className="ct-lb" id="c-date-lb">{way.date}</p>
            <TwoWeekDatePicker aria-labelledby="c-date-lb" locale="ko-KR" value={date} onValueChange={setDate} constraints={[dateOnOrAfter(today)]} />
            <input type="hidden" name="date" value={date ? `${date.year}-${pad(date.month)}-${pad(date.day)}` : ""} />
          </div>
          <div className="ct-f">
            <p className="ct-lb" id="c-time-lb">희망 시간대</p>
            <Chip.RadioRoot className="opk-chips" aria-labelledby="c-time-lb" value={time} onValueChange={(v) => v && setTime(v)}>
              {TIMES.map((t) => (
                <Chip.RadioItem key={t} value={t} variant="outlineWeak" size="large">
                  <Chip.Label>{t}</Chip.Label>
                </Chip.RadioItem>
              ))}
            </Chip.RadioRoot>
            <input type="hidden" name="time" value={time} />
          </div>
        </fieldset>

        {/* 03 문 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">03</span>
            <b>어떤 문을 생각하세요?</b>
            <small>정해진 게 없어도 괜찮아요. 아는 만큼만 골라 주시면 상담이 빨라져요.</small>
          </legend>
          {(door || topic) && (
            <div className="ct-picked">
              <small>{door ? "보고 온 문" : "신청 주제"}</small>
              <b>{door ?? topic}</b>
              {opts && <p>{opts}</p>}
              {door && <input type="hidden" name="door" value={door} />}
              {opts && <input type="hidden" name="opts" value={opts} />}
            </div>
          )}
          <div className="ct-f">
            <p className="ct-lb" id="c-space-lb">
              문을 달 공간 <i>여러 개 골라도 돼요. 목록에 없으면 하고 싶은 말에 적어 주세요.</i>
            </p>
            <div className="opk-chips" role="group" aria-labelledby="c-space-lb">
              {SPACES.map((s) => (
                <Chip.Toggle key={s} variant="outlineWeak" size="large" inputProps={{ name: "space", value: s }}>
                  <Chip.Label>{s}</Chip.Label>
                </Chip.Toggle>
              ))}
            </div>
          </div>
          {!door && (
            <div className="ct-f ct-half">
              <SelectRoot name="method" label="관심 있는 문 방식" onValueChange={() => window.setTimeout(read, 0)}>
                <SelectTrigger placeholder="아직 모르겠어요" />
                <SelectContent>
                  <SelectGroup>
                    {liveMethods.map((m) => (
                      <SelectItem key={m.slug} value={m.name} label={m.name} />
                    ))}
                  </SelectGroup>
                </SelectContent>
              </SelectRoot>
            </div>
          )}
          <div className="ct-f">
            <p className="ct-lb" id="c-when-lb">공사 시기</p>
            <Chip.RadioRoot className="opk-chips" aria-labelledby="c-when-lb" value={when} onValueChange={(v) => v && setWhen(v)}>
              {WHENS.map((t) => (
                <Chip.RadioItem key={t} value={t} variant="outlineWeak" size="large">
                  <Chip.Label>{t}</Chip.Label>
                </Chip.RadioItem>
              ))}
            </Chip.RadioRoot>
            <input type="hidden" name="when" value={when} />
          </div>
          <div className="ct-f">
            <TextField label="하고 싶은 말" name="memo" key={topic ?? ""} defaultValue={topic ? `${topic} 신청합니다.` : undefined}>
              <TextFieldTextarea placeholder="예) 거실과 주방 사이에 중문을 달고 싶어요. 입구 폭은 약 1,800mm예요." />
            </TextField>
          </div>
        </fieldset>

        {/* 04 연락처 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">04</span>
            <b>누구에게 연락드릴까요?</b>
            <small>가입하지 않아도 돼요. 이름과 연락처, 개인정보 동의만 있으면 신청할 수 있어요.</small>
          </legend>
          <div className="ct-grid">
            <TextField label="이름" required showRequiredIndicator invalid={!!errors.name} errorMessage={errors.name} name="name">
              <TextFieldInput autoComplete="name" placeholder="예) 홍길동" />
            </TextField>
            <TextField label="휴대폰 번호" description="일정 안내를 문자로 보내 드려요" required showRequiredIndicator invalid={!!errors.phone} errorMessage={errors.phone} name="phone">
              <TextFieldInput type="tel" inputMode="tel" autoComplete="tel" placeholder="예) 010-1234-5678" />
            </TextField>
            <TextField label="사는 지역" description={`시와 구까지만 적어 주세요${purpose === MEASURE ? `. 실측은 지금 ${MEASURE_AREA}에서 해요` : ""}`} name="region">
              <TextFieldInput autoComplete="address-level2" placeholder="예) 서울 마포구" />
            </TextField>
          </div>
          <div className={`ct-agree${errors.agree ? " invalid" : ""}`}>
            <div className="ct-agree-row">
              <Checkbox label="개인정보 수집과 이용에 동의해요 (필수)" tone="brand" size="large" invalid={!!errors.agree} inputProps={{ id: "c-agree", name: "agree", value: "yes" }} />
              <button type="button" className="ct-more" aria-expanded={terms} onClick={() => setTerms((t) => !t)}>
                {terms ? "접기" : "동의 내용 보기"}
              </button>
            </div>
            <div className={`ct-terms-w${terms ? " open" : ""}`} aria-hidden={!terms}>
              <dl className="ct-terms">
                <div><dt>수집 항목</dt><dd>이름, 연락처, 지역, 상담 방법, 희망 일정, 관심 공간, 문 방식, 공사 시기, 고른 문 구성, 하고 싶은 말 (필수: 이름, 연락처)</dd></div>
                <div><dt>이용 목적</dt><dd>상담 일정 확인과 연락</dd></div>
                <div><dt>보유 기간</dt><dd>상담이 끝난 날부터 1년 동안 보관한 뒤 지워요. 법에 따라 보관해야 할 때는 그 기간만 보관해요.</dd></div>
                <div><dt>동의 거부</dt><dd>필수 항목에 동의하지 않으면 신청을 보낼 수 없어요. <Link href="/privacy" target="_blank" rel="noopener">개인정보처리방침 보기 ↗</Link></dd></div>
              </dl>
            </div>
            {errors.agree && <p className="err">{errors.agree}</p>}
          </div>
        </fieldset>

        {errCount > 0 && <Callout tone="critical" role="alert" className="cf-err-sum" description={`입력이 빠진 칸이 ${errCount}개 있어요. 빨간 칸을 채워 주세요.`} />}
      </form>

      {/* 오른쪽 — 내 신청 요약 · 보내기 */}
      <aside className="ct-side">
        <div className="ct-sum">
          <div className="ct-sum-h">
            <b>내 신청</b>
            <span className={left ? "" : "ok"}>{left ? `필수 ${left}개 남음` : "신청 준비 완료"}</span>
          </div>
          <figure className="ct-sum-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={way.img} alt="" />
            <figcaption>{isAlert ? "OPK MASTER 앱 출시 알림" : way.v}</figcaption>
          </figure>
          <dl>
            <div><dt>일정</dt><dd>{date ? whenText(dateText(date), snap.time) : <i>{whenText("", snap.time)}</i>}</dd></div>
            <div><dt>공간</dt><dd>{snap.spaces.length ? snap.spaces.join(" / ") : <i>아직 고르지 않음</i>}</dd></div>
            <div><dt>문</dt><dd>{doorText || <i>아직 모르겠어요</i>}</dd></div>
            <div><dt>공사 시기</dt><dd>{snap.when}</dd></div>
          </dl>
          <ul className="ct-req">
            <li className={snap.name ? "ok" : ""}><Check />이름</li>
            <li className={snap.phone.length >= 9 ? "ok" : ""}><Check />휴대폰 번호</li>
            <li className={snap.agree ? "ok" : ""}><Check />동의</li>
          </ul>
          <button type="submit" form="cf-form" className="ct-submit" disabled={sending} aria-busy={sending}>
            {isAlert ? "출시 알림 신청하기" : `${purpose} 신청하기`}
            <span aria-hidden="true">→</span>
          </button>
          <p className="ct-sum-note">
            {isAlert ? "앱이 나오면 문자로 알려 드려요. 신청만으로 비용이 생기지 않아요." : `신청하면 ${consultTerms.reply} 담당자가 연락드려요. 신청만으로는 비용이 생기지 않아요.`}
            {purpose === MEASURE && !isAlert && ` ${consultTerms.measure}.`}
          </p>
        </div>
        <div className="ct-shop">
          <b>{showroom.name}</b>
          <span>{showroom.status} / {showroom.address}</span>
          <span>바로 묻고 싶다면 전화 {contact.phone} ({contact.hours})</span>
        </div>
      </aside>
    </div>
  );
}
