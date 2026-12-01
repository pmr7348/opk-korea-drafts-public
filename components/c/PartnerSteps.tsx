"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TextField, TextFieldInput, TextFieldTextarea } from "seed-design/ui/text-field";
import { Chip } from "seed-design/ui/chip";
import { Checkbox } from "seed-design/ui/checkbox";
import { Callout } from "seed-design/ui/callout";
import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";
import { emailError, focusFirstError, phoneError, scrollToEl, sendInquiry } from "@/components/site/formScroll";
import { consultTerms, PARTNER_TYPES, sampleBoxes } from "@/content/site";
import Btn from "@/components/r/Btn";

/**
 * 파트너 문의서 — 11-23 기획(dasom-v2) B2B 4단계(업체 유형 → 필요한 것 → 유형별 정보 → 담당자) + 오른쪽 「문의 요약」 · 유형별 준비 자료를 v3 결 · SEED 부품으로. 하십시오체.
 * 쿼리: ?type= 업체 유형 · ?memo= 문의 내용 (엔터프라이즈 카드 · 자료실에서 넘어옴)
 * 최소 주문 · 교육 일정 · 조합 제안 기간은 가 데이터 (PH-020 · PH-027 · PH-028 · PH-067)
 */
type Kind = "site" | "factory" | "hw" | "master" | "none";
const TYPES: Record<string, { en: string; img: string; desc: string; kind: Kind; prep: string[]; memo: string }> = {
  "문 브랜드": { en: "Brand", img: "/media/library/lb-sales.webp", desc: "자체 브랜드로 문을 판매하는 회사", kind: "factory", prep: ["브랜드 소개서", "지금 판매하는 문 라인업", "연 판매 물량"], memo: "예) 자체 중문 브랜드 운영 중, 연동 도어 라인에 OPK 하드웨어 적용 검토, 카탈로그와 샘플 박스 요청" },
  "문 제작 공장": { en: "Factory", img: "/media/library/lb-factory.webp", desc: "골조와 유리, 하드웨어를 받아 문을 만드는 공장", kind: "factory", prep: ["생산 설비와 월 생산량", "필요한 부품 목록", "지금 쓰는 시스템"], memo: "예) 월 300세트 생산, 골조와 하드웨어 규격 공급 문의, 샘플 박스 요청" },
  "건설 / 설계": { en: "Builder / Architect", img: "/media/contact/ct-site.webp", desc: "건설 현장과 설계, 인테리어 사무소", kind: "site", prep: ["현장 이름과 세대 수", "타입별 평면도 / 입면도", "납품 희망 시기"], memo: "예) OO 현장 120세대, 엇갈림 도어 120세트, 2027년 3월 납품 희망, 카탈로그 요청" },
  "하드웨어 구매": { en: "Hardware", img: "/media/ent2/ent-hub.webp", desc: "레일, 롤러, 댐퍼 같은 부품만 사는 업체", kind: "hw", prep: ["필요한 품목과 규격", "예상 수량", "납품 지역"], memo: "예) 롤러 200개, 댐퍼 200개, 분기마다 정기 공급 희망" },
  "시공 기사 (OPK 마스터)": { en: "Installer", img: "/media/partners/pp-training.webp", desc: "OPK 문을 시공하는 기사와 시공 업체", kind: "master", prep: ["활동 지역", "시공 경력과 주력 문", "사업자등록증 (없으면 소속 업체 이름)"], memo: "예) 경기 남부, 중문 시공 7년, 주 3~4건 가능, 교육 일정 문의" },
  기타: { en: "Other", img: "/media/library/lb-docs.webp", desc: "그 밖의 협업과 제휴", kind: "none", prep: ["문의 내용", "관련 자료가 있다면 첨부"], memo: "예) 전시회 공동 참가 제안, 회사 소개서 요청" },
};
const LEGACY: Record<string, string> = { "OPK를 쓰는 브랜드": "문 브랜드", "인테리어 / 설계": "건설 / 설계", "건설사 / 시공사": "건설 / 설계", "시공 기사": "시공 기사 (OPK 마스터)" };
const NEEDS = ["견적", "카탈로그 / 자료", "샘플 박스", "도면 / 규격 검토", "공장 방문 / 쇼룸(오픈 후)", "시공 교육"];
const PARTS = ["하드웨어", "골조", "유리", "손잡이"];
const HW_ITEMS = ["레일", "롤러 / 행거", "댐퍼", "연동 장치"];
const DOORS = ["엇갈림 / 연동 / 양개 동기 (슬라이딩)", "폴딩", "여닫이 / 중심축(피벗)", "포켓 / 고스트(행거)"];
const CAREER = ["1년 미만", "1~3년", "3~10년", "10년 이상"];
const STEP3: Record<Kind, { t: string; s: string }> = {
  site: { t: "어떤 현장인가요?", s: "현장 규모와 일정을 알려 주시면 도면을 받은 뒤 약 3일 안에 조합과 견적을 드립니다." },
  factory: { t: "어떻게 생산하고 계십니까?", s: "생산 규모와 필요한 부품을 알려 주시면 공급 형태를 맞춰 제안합니다. 최소 주문은 월 50세트이고, 그보다 적어도 먼저 문의할 수 있습니다." },
  hw: { t: "어떤 품목이 필요하십니까?", s: "품목과 수량을 알려 주시면 공급가와 납기를 안내합니다. 최소 주문은 부품 코드별 1박스입니다. OPK DE(한국형 라인)가 필요하면 문의 내용에 적어 주십시오." },
  master: { t: "어디서 활동하십니까?", s: "활동 지역과 경력을 보고 교육 일정과 첫 현장 일정을 안내합니다. 교육은 매월 첫째 주에 1일 과정으로 엽니다." },
  none: { t: "유형별 질문", s: "유형을 고르면 그 유형에 맞는 질문이 나옵니다. 문의 내용을 편하게 적어 주십시오." },
};
const BRAND_STEP3 = { t: "판매 규모가 어느 정도입니까?", s: "판매 규모와 필요한 부품을 알려 주시면 공급 형태를 맞춰 제안합니다. 최소 주문은 연 300세트입니다. 공급가표는 계약 단계에서 드립니다." };
const SIZE_K: Record<Kind, string> = { site: "물량", factory: "월 생산", hw: "수량", master: "활동 지역", none: "규모" };
const sizeK = (t: string) => (t === "문 브랜드" ? "연 판매" : SIZE_K[TYPES[t]?.kind ?? "none"]);
const telFmt = (p: string) => p.replace(/^(02|0\d{2})(\d{3,4})(\d{4})$/, "$1-$2-$3");

type Snap = { needs: string[]; samples: string[]; size: string; company: string; person: string; phone: string; agree: boolean };
const EMPTY: Snap = { needs: [], samples: [], size: "", company: "", person: "", phone: "", agree: false };

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);

const chips = (name: string, list: readonly string[], defaults: string[] = []) => (
  <div className="opk-chips">
    {list.map((v) => (
      <Chip.Toggle key={v} variant="outlineWeak" size="large" defaultChecked={defaults.includes(v)} inputProps={{ name, value: v }}>
        <Chip.Label>{v}</Chip.Label>
      </Chip.Toggle>
    ))}
  </div>
);

export default function PartnerSteps() {
  const [type, setType] = useState("");
  const [memo, setMemo] = useState<string>();
  const [pre, setPre] = useState<string[]>([]);
  const [snap, setSnap] = useState<Snap>(EMPTY);
  const [terms, setTerms] = useState(false);
  const [sent, setSent] = useState<(Snap & { type: string; ticket: string }) | null>(null);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tries, setTries] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const raw = q.get("type");
    const t = raw ? (LEGACY[raw] ?? raw) : null;
    if (t && TYPES[t]) setType(t);
    const m = q.get("memo");
    if (m) {
      setMemo(m);
      setPre([/샘플/.test(m) && "샘플 박스", /자료|카탈로그|소개서|원본/.test(m) && "카탈로그 / 자료", /규격|치수|도면/.test(m) && "도면 / 규격 검토"].filter(Boolean) as string[]);
    }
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
      needs: f.getAll("need").map(String),
      samples: f.getAll("sample").map(String),
      size: String(f.get("size") ?? f.get("volume") ?? f.get("qty") ?? f.get("area") ?? "").trim(),
      company: String(f.get("company") ?? "").trim(),
      person: String(f.get("person") ?? "").trim(),
      phone: String(f.get("phone") ?? "").replace(/[^0-9]/g, ""),
      agree: !!f.get("agree"),
    };
    setSnap(s);
    if (Object.keys(errors).length) {
      const n = { ...errors };
      if (type) delete n.type;
      if (s.company) delete n.company;
      if (s.person) delete n.person;
      if (!phoneError(String(f.get("phone") ?? ""))) delete n.phone;
      if (s.agree) delete n.agree;
      setErrors(n);
    }
  };
  useEffect(read, [type, pre]); // eslint-disable-line react-hooks/exhaustive-deps

  const meta = type ? TYPES[type] : undefined;
  const kind: Kind = meta?.kind ?? "none";
  const isBrand = type === "문 브랜드";
  const step3 = isBrand ? BRAND_STEP3 : STEP3[kind];
  const left = [!type, !snap.company, !snap.person, snap.phone.length < 9, !snap.agree].filter(Boolean).length;
  const wantSample = snap.needs.includes("샘플 박스");
  const errCount = Object.keys(errors).length;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!type) er.type = "업체 유형을 하나 골라 주십시오.";
    const isMaster = kind === "master";
    if (!String(f.get("company") ?? "").trim()) er.company = isMaster ? "상호나 소속 업체를 적어 주십시오. 없으면 본인 이름을 적어 주십시오." : "회사 이름을 적어 주십시오.";
    if (!String(f.get("person") ?? "").trim()) er.person = isMaster ? "이름을 적어 주십시오." : "담당자 이름을 적어 주십시오.";
    const pe = phoneError(String(f.get("phone") ?? ""));
    if (pe) er.phone = pe;
    const ee = emailError(String(f.get("email") ?? ""));
    if (ee) er.email = ee;
    if (!f.get("agree")) er.agree = "개인정보 수집과 이용 동의에 체크해 주십시오. 내용은 [동의 내용 보기]에서 확인할 수 있습니다.";
    setErrors(er);
    if (Object.keys(er).length) return setTries((n) => n + 1);
    setSending(true);
    const ticket = await sendInquiry("partner", e.currentTarget);
    setSending(false);
    setSent({ ...snap, type, ticket });
  }

  if (sent) {
    const k = TYPES[sent.type]?.kind ?? "none";
    return (
      <div className="ct-done" role="status" ref={done}>
        <span className="ct-done-ic">
          <Check />
        </span>
        <h2>파트너 문의를 받았습니다</h2>
        <p className="ct-done-d">
          {sent.ticket && <b className="cf-ticket">접수 번호 {sent.ticket}</b>}
          {sent.company} {sent.person}님, <b>{consultTerms.reply}</b> {telFmt(sent.phone)}로 연락드리겠습니다. 번호가 틀렸다면 문의서를 한 번 더 보내 주십시오.
        </p>
        <dl className="ct-done-sum">
          <div><dt>업체 유형</dt><dd>{sent.type}</dd></div>
          <div><dt>필요한 것</dt><dd>{sent.needs.length ? sent.needs.join(" / ") : "상담 때 확인"}</dd></div>
          {sent.type !== "기타" && <div><dt>{sizeK(sent.type)}</dt><dd>{sent.size || "상담 때 확인"}</dd></div>}
          {sent.samples.length > 0 && <div><dt>샘플 박스</dt><dd>{sent.samples.join(", ")} ({sent.samples.length > 1 ? `${sent.samples.length}박스 중 ${sent.samples.length - 1}박스 실비` : "무료"}, 사업자 확인 뒤 약 1주 안에 발송)</dd></div>}
        </dl>
        <ol className="ct-next">
          <li><em>01</em><b>담당자 연락</b><span>{consultTerms.reply} 유형별 담당자가 전화나 메일로 연락드립니다.</span></li>
          {k === "master" ? (
            <>
              <li><em>02</em><b>사업자 인증</b><span>사업자등록증이나 소속 업체 승인을 확인합니다.</span></li>
              <li><em>03</em><b>교육과 평가</b><span>매월 첫째 주에 1일 과정으로 엽니다. 장소와 비용은 담당자가 연락드릴 때 안내합니다.</span></li>
            </>
          ) : (
            <>
              <li><em>02</em><b>{sent.needs.some((n) => /자료|샘플/.test(n)) ? "자료 발송" : "필요한 것 확인"}</b><span>{sent.needs.some((n) => /자료|샘플/.test(n)) ? "카탈로그는 이메일로, 샘플 박스는 사업자 확인 뒤 약 1주 안에 보내 드립니다." : "담당자가 연락드릴 때 필요한 자료를 여쭙니다."}</span></li>
              <li><em>03</em><b>{k === "site" ? "견적과 도면 확인" : k === "hw" ? "견적과 공급 안내" : k === "factory" ? "공급 조건 상담" : "답변"}</b><span>{k === "site" ? "도면을 받은 날부터 약 3일 안에 맞는 조합과 규격, 견적을 드립니다." : k === "hw" ? "품목과 수량을 보고 공급가와 납기를 안내합니다." : k === "factory" ? "판매나 생산 규모를 보고 공급 형태를 정합니다. 공급가표는 계약 단계에서 드립니다." : "문의 내용에 맞는 담당자가 답합니다."}</span></li>
            </>
          )}
        </ol>
        <div className="ct-done-acts">
          <Btn href="/enterprise/resources" look="fill">자료실 둘러보기</Btn>
          <Link href="/enterprise" className="ct-text">엔터프라이즈 홈</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="g4 ct-layout">
      <form ref={form} id="pf-form" className="ct-form opk-form" onSubmit={onSubmit} onChange={read} noValidate>
        <p className="ct-reqnote">
          <span className="req">*</span>는 꼭 입력해 주십시오.
        </p>
        <input type="hidden" name="type" value={type} />

        {/* 01 업체 유형 */}
        <fieldset className={`ct-step${errors.type ? " invalid" : ""}`}>
          <legend className="ct-step-h">
            <span className="ct-idx">01</span>
            <b>
              어떤 업체이십니까?<span className="req">*</span>
            </b>
            <small>유형에 맞는 담당자가 연락드리고, 아래 질문도 유형에 맞게 바뀝니다. 두 가지에 해당하면 주로 하는 일을 고르십시오. 인테리어 업체는 건설과 설계 유형을 고르십시오.</small>
          </legend>
          <div className="ct-ways ct-types" role="radiogroup" aria-label="업체 유형">
            {PARTNER_TYPES.filter((t) => t !== "기타").map((t) => (
              <label key={t} className={`ct-way${type === t ? " on" : ""}`}>
                <input type="radio" name="type-pick" value={t} checked={type === t} onChange={() => setType(t)} />
                <span className="ct-way-ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={TYPES[t].img} alt="" loading="lazy" />
                  <i className="ct-tick"><Check /></i>
                  <span className="sg-note ct-ai">AI 연출 이미지</span>
                </span>
                <span className="ct-way-in">
                  <span className="ct-way-en">{TYPES[t].en}</span>
                  <b>{t}</b>
                  <span className="ct-way-d">{TYPES[t].desc}</span>
                </span>
              </label>
            ))}
            {/* 11-24 C-01: 5장이 3칸 폭을 5등분하던 것 → 3열 × 2줄, 「기타 협업 / 제휴」를 여섯째 칸으로 */}
            <label className={`ct-other${type === "기타" ? " on" : ""}`}>
              <input type="radio" name="type-pick" value="기타" checked={type === "기타"} onChange={() => setType("기타")} />
              <span>해당하는 유형이 없나요?</span>
              <b>기타 협업 / 제휴</b>
            </label>
          </div>
          {errors.type && <p className="err">{errors.type}</p>}
        </fieldset>

        {/* 02 필요한 것 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">02</span>
            <b>무엇이 필요하십니까?</b>
            <small>여러 개 골라도 됩니다. 고른 항목을 준비해 연락드립니다.</small>
          </legend>
          <div key={pre.join()}>{chips("need", NEEDS, pre)}</div>
          {wantSample && (
            <div className="ct-f">
              <p className="ct-lb">
                어떤 샘플 박스가 필요하십니까? <i>첫 박스 무료, 두 번째부터 실비</i>
              </p>
              {chips("sample", sampleBoxes.map((b) => b.name))}
            </div>
          )}
        </fieldset>

        {/* 03 유형별 정보 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">03</span>
            <b>{type ? step3.t : "유형별 질문"}</b>
            <small>{type ? step3.s : "업체 유형을 고르면 유형에 맞는 질문이 여기에 나옵니다."}</small>
          </legend>
          {kind === "site" && (
            <div className="ct-grid">
              <TextField label="현장 / 프로젝트 이름" name="site"><TextFieldInput placeholder="예) OO 아파트 신축 현장" /></TextField>
              <TextField label="현장 지역" name="region"><TextFieldInput placeholder="예) 경기 화성시" /></TextField>
              <TextField label="물량" name="volume"><TextFieldInput placeholder="예) 120세대, 문 240세트" /></TextField>
              <TextField label="납품 희망 시기" name="due"><TextFieldInput placeholder="예) 2027년 3월" /></TextField>
            </div>
          )}
          {kind === "factory" && (
            <>
              <div className="ct-grid">
                <TextField label={isBrand ? "연 판매 규모" : "월 생산 규모"} name="size"><TextFieldInput placeholder={isBrand ? "예) 연 500세트" : "예) 월 300세트"} /></TextField>
                <TextField label="지금 쓰는 시스템" name="current"><TextFieldInput placeholder="예) 국내 OO 하드웨어" /></TextField>
              </div>
              <div className="ct-f">
                <p className="ct-lb">필요한 부품 <i>여러 개 선택</i></p>
                {chips("parts", PARTS)}
              </div>
            </>
          )}
          {kind === "hw" && (
            <>
              <div className="ct-f">
                <p className="ct-lb">필요한 품목 <i>여러 개 선택</i></p>
                {chips("items", HW_ITEMS)}
              </div>
              <div className="ct-grid ct-f">
                <TextField label="예상 수량" name="qty"><TextFieldInput placeholder="예) 롤러 200개, 댐퍼 200개, 분기마다" /></TextField>
                <TextField label="납품 지역" name="region"><TextFieldInput placeholder="예) 경기 김포 공장" /></TextField>
              </div>
            </>
          )}
          {kind === "master" && (
            <>
              <div className="ct-grid">
                <TextField label="활동 지역" name="area"><TextFieldInput placeholder="예) 경기 남부, 서울 강남" /></TextField>
              </div>
              <div className="ct-f">
                <p className="ct-lb">시공 경력</p>
                <Chip.RadioRoot className="opk-chips" name="career" aria-label="시공 경력">
                  {CAREER.map((c) => (
                    <Chip.RadioItem key={c} value={c} variant="outlineWeak" size="large">
                      <Chip.Label>{c}</Chip.Label>
                    </Chip.RadioItem>
                  ))}
                </Chip.RadioRoot>
              </div>
              <div className="ct-f">
                <p className="ct-lb">주로 시공하는 문 <i>여러 개 선택</i></p>
                {chips("doors", DOORS)}
              </div>
            </>
          )}
          <div className="ct-grid ct-f">
            <AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
              <AttachmentInput name="명함" hint="사진 또는 PDF (없어도 됩니다)" />
            </AttachmentField>
            <AttachmentField name="plan" label={kind === "master" ? "시공 사진 / 포트폴리오" : "도면 / 자료"} description={kind === "master" ? "이미지, PDF (없어도 됩니다)" : "PDF, 이미지, DWG, DXF (없어도 됩니다)"} maxFiles={1} accept={["image/*", ".pdf", ".dwg", ".dxf"]}>
              <AttachmentInput name={kind === "master" ? "시공 사진 / 포트폴리오" : "도면 / 자료"} hint={kind === "master" ? "이미지, PDF (없어도 됩니다)" : "PDF, 이미지, DWG, DXF (없어도 됩니다)"} />
            </AttachmentField>
          </div>
          <div className="ct-f">
            <TextField label="문의 내용" name="memo" key={memo ?? ""} defaultValue={memo}>
              <TextFieldTextarea placeholder={meta?.memo ?? TYPES["건설 / 설계"].memo} />
            </TextField>
          </div>
        </fieldset>

        {/* 04 담당자 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">04</span>
            <b>담당자 정보</b>
            <small>회신은 연락처로 드립니다. 카탈로그와 자료는 이메일로 보내고, 이메일을 비워 두면 담당자가 연락드릴 때 받을 주소를 여쭙니다.</small>
          </legend>
          <div className="ct-grid">
            <TextField label={kind === "master" ? "상호나 소속 업체" : "회사 이름"} required showRequiredIndicator invalid={!!errors.company} errorMessage={errors.company} name="company">
              <TextFieldInput autoComplete="organization" placeholder={kind === "master" ? "예) OO인테리어 (없으면 본인 이름)" : "예) (주)OO도어"} />
            </TextField>
            <TextField label={kind === "master" ? "이름" : "담당자 / 직함"} required showRequiredIndicator invalid={!!errors.person} errorMessage={errors.person} name="person">
              <TextFieldInput autoComplete="name" placeholder={kind === "master" ? "예) 홍길동" : "예) 홍길동 과장"} />
            </TextField>
            <TextField label="연락처" required showRequiredIndicator invalid={!!errors.phone} errorMessage={errors.phone} name="phone">
              <TextFieldInput type="tel" inputMode="tel" autoComplete="tel" placeholder="예) 010-1234-5678" />
            </TextField>
            <TextField label="이메일" description="자료 받을 주소" invalid={!!errors.email} errorMessage={errors.email} name="email">
              <TextFieldInput type="email" autoComplete="email" placeholder="예) name@company.com" />
            </TextField>
          </div>
          <div className={`ct-agree${errors.agree ? " invalid" : ""}`}>
            <div className="ct-agree-row">
              <Checkbox label="개인정보 수집과 이용에 동의합니다 (필수)" tone="brand" size="large" invalid={!!errors.agree} inputProps={{ id: "p-agree", name: "agree", value: "yes" }} />
              <button type="button" className="ct-more" aria-expanded={terms} onClick={() => setTerms((t) => !t)}>
                {terms ? "접기" : "동의 내용 보기"}
              </button>
            </div>
            <div className={`ct-terms-w${terms ? " open" : ""}`} aria-hidden={!terms}>
              <dl className="ct-terms">
                <div><dt>수집 항목</dt><dd>업체 유형, 회사 이름, 담당자와 직함, 연락처, 이메일, 현장이나 생산 정보, 첨부 파일(명함, 도면, 시공 사진), 문의 내용 (필수: 업체 유형, 회사 이름, 담당자, 연락처)</dd></div>
                <div><dt>이용 목적</dt><dd>파트너 문의 답변, 자료와 샘플 박스 발송</dd></div>
                <div><dt>보유 기간</dt><dd>문의를 마친 날부터 1년 동안 보관한 뒤 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다. <Link href="/privacy" target="_blank" rel="noopener">개인정보처리방침 보기 ↗</Link></dd></div>
                <div><dt>동의 거부</dt><dd>필수 항목에 동의하지 않으면 파트너 문의를 보낼 수 없습니다. 나머지 항목은 적지 않아도 문의할 수 있습니다.</dd></div>
              </dl>
            </div>
            {errors.agree && <p className="err">{errors.agree}</p>}
          </div>
        </fieldset>

        {errCount > 0 && <Callout tone="critical" role="alert" className="cf-err-sum" description={`입력이 빠진 칸이 ${errCount}개 있습니다. 빨간 칸을 채워 주십시오.`} />}
      </form>

      <aside className="ct-side">
        <div className="ct-sum">
          <div className="ct-sum-h">
            <b>문의 요약</b>
            <span className={left ? "" : "ok"}>{left ? `필수 ${left}개 남음` : "보낼 준비 완료"}</span>
          </div>
          <figure className="ct-sum-img">
            {meta ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={meta.img} alt="" />
            ) : (
              <span className="ct-sum-empty">업체 유형을 고르면 여기에 요약됩니다</span>
            )}
            {meta && <figcaption>{type}</figcaption>}
          </figure>
          <dl>
            <div><dt>업체 유형</dt><dd>{type || <i>아직 고르지 않음</i>}</dd></div>
            <div><dt>필요한 것</dt><dd>{snap.needs.length ? snap.needs.join(" / ") : <i>아직 고르지 않음</i>}</dd></div>
            {type && type !== "기타" && <div><dt>{sizeK(type)}</dt><dd>{snap.size || <i>상담 때 확인</i>}</dd></div>}
            {wantSample && <div><dt>샘플 박스</dt><dd>{snap.samples.length ? snap.samples.join(", ") : <i>박스를 골라 주십시오</i>}</dd></div>}
          </dl>
          <ul className="ct-req">
            <li className={type ? "ok" : ""}><Check />업체 유형</li>
            <li className={snap.company ? "ok" : ""}><Check />회사</li>
            <li className={snap.person ? "ok" : ""}><Check />담당자</li>
            <li className={snap.phone.length >= 9 ? "ok" : ""}><Check />연락처</li>
            <li className={snap.agree ? "ok" : ""}><Check />동의</li>
          </ul>
          <button type="submit" form="pf-form" className="ct-submit" disabled={sending} aria-busy={sending}>
            문의 보내기
            <span aria-hidden="true">→</span>
          </button>
          <p className="ct-sum-note">{consultTerms.reply} 담당자가 연락드리고, 그때 사업자등록증을 확인합니다.</p>
        </div>
        {meta && (
          <div className="ct-shop">
            <b>준비하시면 빨라집니다</b>
            {meta.prep.map((p) => (
              <span key={p} className="ct-prep">{p}</span>
            ))}
          </div>
        )}
        <div className="ct-shop">
          <b>상생 원칙</b>
          <span>파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 직접 제안하지 않습니다.</span>
        </div>
      </aside>
    </div>
  );
}
