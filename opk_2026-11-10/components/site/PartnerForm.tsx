"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { BtnInner } from "./SubBtn"; // 11-18 dasom-v2: 버튼은 다솜 btn2 체계
import { useEffect, useRef, useState } from "react";
import { consultTerms, contact, PARTNER_TYPES, sampleBoxes } from "@/content/site";
import { RETENTION } from "@/content/privacy"; // (가) PH-058 — 처리방침과 같은 값

/**
 * 11-17 파트너 문의 개편 (B2B 관점) — 업체 유형 → 필요한 것 → 유형별 프로젝트 정보 → 담당자, 오른쪽 「문의 요약」 · 유형별 준비 자료.
 * 모양: app/(site)/contact-plus.css (ct-). 쿼리: ?type= 업체 유형 · ?memo= 문의 내용 (엔터프라이즈 카드 · 자료실 「먼저 받기」에서 넘어옴)
 */
/** 11-19 a-2: 업체 유형 = 사진 대신 라인 아이콘 (1.5 선, 둥근 끝, 48px 상자) */
const TYPE_ICON: Record<string, ReactNode> = {
  "문 브랜드": (<><rect x="12" y="6" width="20" height="36" /><path d="M27 24v2" /><path d="M32 14l8 0 0 10-8 0" /><circle cx="36.5" cy="19" r="1" /></>),
  "문 제작 공장": (<><path d="M6 42V20l10 6v-6l10 6v-6l10 6V8h6v34z" /><path d="M6 42h36" /><path d="M14 34h4M22 34h4M30 34h4" /></>),
  "건설 / 설계": (<><path d="M8 42V16h16v26" /><path d="M24 42V24h16v18" /><path d="M4 42h40" /><path d="M13 22h6M13 28h6M13 34h6M29 30h6M29 36h6" /><path d="M16 16V8l14 0" /></>),
  "하드웨어 구매": (<><path d="M6 12h36" /><path d="M6 16h36" /><circle cx="17" cy="22" r="4" /><circle cx="31" cy="22" r="4" /><path d="M13 30h22v8H13z" /><path d="M17 26v4M31 26v4" /></>),
  "시공 기사 (OPK 마스터)": (<><path d="M30.5 8.5a8 8 0 0 0-9.8 10.3L8 31.5a3.5 3.5 0 0 0 5 5l12.7-12.7A8 8 0 0 0 36 14l-5 5-4.5-1-1-4.5z" /></>),
  기타: (<><circle cx="24" cy="24" r="16" /><path d="M16 24h.01M24 24h.01M32 24h.01" /></>),
};
// 11-23: 유형 아이콘 — 선 아이콘 → 파트너 페이지 카드와 같은 3D 물체(작게). 「기타」 는 선 아이콘 그대로
const TYPE_3D: Record<string, number> = { "문 브랜드": 1, "문 제작 공장": 2, "건설 / 설계": 3, "하드웨어 구매": 4, "시공 기사 (OPK 마스터)": 5 };
const TypeIcon = ({ t }: { t: string }) =>
  TYPE_3D[t] ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="ct-type-ico ct-type-3d" src={`/media/partners/pp-type-${TYPE_3D[t]}.webp?v=1123`} alt="" width={1200} height={900} loading="lazy" />
  ) : (
  <TypeIconLine t={t} />
  );
const TypeIconLine = ({ t }: { t: string }) => (
  <svg className="ct-type-ico" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {TYPE_ICON[t]}
  </svg>
);

type Kind = "site" | "factory" | "hw" | "master" | "none";
// 11-19 문구 검수 02-6: 업체 유형 = PARTNER_TYPES 5가지 + 기타 (「인테리어 · 설계」 · 「건설사 · 시공사」는 「건설 · 설계」로 합침)
const TYPES: Record<string, { en: string; img: string; desc: string; kind: Kind; prep: string[]; memo: string }> = {
  "문 브랜드": { en: "Brand", img: "/media/library/lb-sales.webp", desc: "자체 브랜드로 문을 판매하는 회사", kind: "factory", prep: ["브랜드 소개서", "지금 판매하는 문 라인업", "연 판매 물량"], memo: "예) 자체 중문 브랜드 운영 중, 연동 도어 라인에 OPK 하드웨어 적용 검토, 카탈로그와 샘플 박스 요청" },
  "문 제작 공장": { en: "Factory", img: "/media/library/lb-factory.webp", desc: "골조와 유리, 하드웨어를 받아 문을 만드는 공장", kind: "factory", prep: ["생산 설비와 월 생산량", "필요한 부품 목록", "지금 쓰는 시스템"], memo: "예) 월 300세트 생산, 골조와 하드웨어 규격 공급 문의, 샘플 박스 요청" },
  "건설 / 설계": { en: "Builder / Architect", img: "/media/contact/ct-site.webp", desc: "건설 현장과 설계, 인테리어 사무소", kind: "site", prep: ["현장 이름과 세대 수", "타입별 평면도 / 입면도", "납품 희망 시기"], memo: "예) OO 현장 120세대, 엇갈림 도어 120세트, 2027년 3월 납품 희망, 카탈로그 요청" },
  "하드웨어 구매": { en: "Hardware", img: "/media/ent2/ent-hub.webp", desc: "레일, 롤러, 댐퍼 같은 부품만 사는 업체", kind: "hw", prep: ["필요한 품목과 규격", "예상 수량", "납품 지역"], memo: "예) 롤러 200개, 댐퍼 200개, 분기마다 정기 공급 희망" },
  "시공 기사 (OPK 마스터)": { en: "Installer", img: "/media/partners/pp-training.webp", desc: "OPK 문을 시공하는 기사와 시공 업체", kind: "master", prep: ["활동 지역", "시공 경력과 주력 문", "사업자등록증 (없으면 소속 업체 이름)"], memo: "예) 경기 남부, 중문 시공 7년, 주 3~4건 가능, 교육 일정 문의" },
  기타: { en: "Other", img: "/media/library/lb-docs.webp", desc: "그 밖의 협업과 제휴", kind: "none", prep: ["문의 내용", "관련 자료가 있다면 첨부"], memo: "예) 전시회 공동 참가 제안, 회사 소개서 요청" },
};
/** 예전 링크의 ?type= 값 → 지금 유형 이름 (북마크 · 다른 페이지 링크 호환) */
const LEGACY_TYPES: Record<string, string> = {
  "OPK를 쓰는 브랜드": "문 브랜드",
  "인테리어 / 설계": "건설 / 설계",
  "건설사 / 시공사": "건설 / 설계",
};
const NEEDS = ["견적", "카탈로그 / 자료", "샘플 박스", "도면 / 규격 검토", "쇼룸 / 공장 방문", "시공 교육"] as const;
const PARTS = ["하드웨어", "골조", "유리", "손잡이"];
const HW_ITEMS = ["레일", "롤러 / 행거", "댐퍼", "연동 장치"]; // 11-19 22 #16: OPK DE 는 품목이 아니라 라인 — 안내 문장으로
// 11-19 02-20: B2B 방식 이름 (+ 22 #15 처음 보는 기사를 위해 다른 쪽 이름 괄호)
const DOORS = ["엇갈림 / 연동 / 양개 동기 (슬라이딩)", "폴딩", "여닫이 / 중심축(피벗)", "포켓 / 고스트(행거)"];
const CAREER = ["1년 미만", "1~3년", "3~10년", "10년 이상"];
const STEP3: Record<Kind, { t: string; s: string }> = {
  site: { t: "어떤 현장인가요?", s: "현장 규모와 일정을 알려 주시면 도면을 받은 뒤 약 3일 안에 조합과 견적을 드립니다." }, // (가) PH-067
  // (가) PH-020 최소 주문
  factory: { t: "어떻게 생산하고 계세요?", s: "생산 규모와 필요한 부품을 알려 주시면 공급 형태를 맞춰 제안합니다. 최소 주문은 월 50세트이고, 그보다 적어도 먼저 문의할 수 있습니다." },
  hw: { t: "어떤 품목이 필요하세요?", s: "품목과 수량을 알려 주시면 공급가와 납기를 안내합니다. 최소 주문은 부품 코드별 1박스입니다. OPK DE(한국형 라인)가 필요하면 문의 내용에 적어 주십시오." },
  master: { t: "어디서 활동하세요?", s: "활동 지역과 경력을 보고 교육 일정과 첫 현장 일정을 안내합니다. 교육은 매월 첫째 주에 1일 과정으로 엽니다." }, // (가) PH-028
  none: { t: "무엇을 도와드릴까요?", s: "문의 내용을 편하게 적어 주십시오." },
};
// 11-19 02-22: 문 브랜드는 생산이 아니라 판매 규모를 묻고, 단위는 연
const BRAND_STEP3 = { t: "판매 규모가 어느 정도인가요?", s: "판매 규모와 필요한 부품을 알려 주시면 공급 형태를 맞춰 제안합니다. 최소 주문은 연 300세트입니다. 공급가표는 계약 단계에서 드립니다." }; // (가) PH-020
// 11-19 22 #24: 요약 · 완료의 「규모」 칸 이름을 03단계 라벨과 같게
const SIZE_K: Record<Kind, string> = { site: "물량", factory: "월 생산", hw: "수량", master: "활동 지역", none: "규모" };
const sizeK = (t: string) => (t === "문 브랜드" ? "연 판매" : SIZE_K[TYPES[t]?.kind ?? "none"]);
const telFmt = (p: string) => p.replace(/^(02|0\d{2})(\d{3,4})(\d{4})$/, "$1-$2-$3");

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 12.5l4 4 8-9" />
    </svg>
  );
}

type Snap = { needs: string[]; samples: string[]; size: string; company: string; person: string; phone: string; agree: boolean };
const EMPTY: Snap = { needs: [], samples: [], size: "", company: "", person: "", phone: "", agree: false };

export default function PartnerForm() {
  const [type, setType] = useState<string>("");
  const [memo, setMemo] = useState<string>();
  const [snap, setSnap] = useState<Snap>(EMPTY);
  const [files, setFiles] = useState<{ card?: string; plan?: string }>({});
  const [terms, setTerms] = useState(false);
  const [sent, setSent] = useState<(Snap & { type: string }) | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const raw = q.get("type");
    const t = raw ? LEGACY_TYPES[raw] ?? raw : null;
    if (t && TYPES[t]) setType(t);
    const m = q.get("memo");
    if (m) setMemo(m);
    // 자료실 · 샘플 박스 링크에서 넘어오면 「필요한 것」 미리 체크
    // 11-19 22 #35 · 19 #17: 규격표 · 자료 요청에서 넘어와도 같은 항목을 다시 고르지 않게
    if (m) {
      const pre = [/샘플/.test(m) && "샘플 박스", /자료|카탈로그|소개서|원본/.test(m) && "카탈로그 / 자료", /규격|치수|도면/.test(m) && "도면 / 규격 검토"].filter(Boolean) as string[];
      if (pre.length) setSnap((s) => ({ ...s, needs: pre }));
    }
  }, []);

  const read = () => {
    if (!form.current) return;
    const f = new FormData(form.current);
    setSnap({
      needs: f.getAll("need").map(String),
      samples: f.getAll("sample").map(String),
      size: String(f.get("size") ?? f.get("volume") ?? f.get("qty") ?? f.get("area") ?? "").trim(),
      company: String(f.get("company") ?? "").trim(),
      person: String(f.get("person") ?? "").trim(),
      phone: String(f.get("phone") ?? "").replace(/[^0-9]/g, ""),
      agree: !!f.get("agree"),
    });
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!type) er.type = "업체 유형을 하나 골라 주십시오.";
    const isMaster = TYPES[type]?.kind === "master";
    if (!snap.company) er.company = isMaster ? "상호나 소속 업체를 적어 주십시오. 없으면 본인 이름을 적어 주십시오." : "회사 이름을 적어 주십시오.";
    if (!snap.person) er.person = isMaster ? "이름을 적어 주십시오." : "담당자 이름을 적어 주십시오.";
    if (!snap.phone) er.phone = "연락처를 적어 주십시오. 예) 010-1234-5678";
    else if (snap.phone.length < 9) er.phone = "연락처 숫자가 모자랍니다. 지역번호나 010부터 다시 적어 주십시오. 예) 010-1234-5678";
    if (!snap.agree) er.agree = "개인정보 수집과 이용 동의에 체크해 주십시오. 내용은 [동의 내용 보기]에서 확인할 수 있습니다.";
    setErrors(er);
    if (Object.keys(er).length) {
      setTimeout(() => form.current?.querySelector(".invalid")?.scrollIntoView({ behavior: "smooth", block: "center" }), 0);
      return;
    }
    setSent({ ...snap, type });
    // 11-23 QA enterprise-contact #2: 맨 위로 올라가 완료 표시가 접힌 아래에 있던 것 → 완료 블록 머리로(상담 신청과 같게)
    window.setTimeout(() => {
      const done = document.querySelector<HTMLElement>(".ct-done");
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;
      const y = done ? done.getBoundingClientRect().top + window.scrollY - hh - 24 : 0;
      const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
      if (w.__lenis) w.__lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    }, 60);
  }

  const meta = type ? TYPES[type] : undefined;
  const kind: Kind = meta?.kind ?? "none";
  const isBrand = type === "문 브랜드";
  const step3 = isBrand ? BRAND_STEP3 : STEP3[kind];
  const left = [!type, !snap.company, !snap.person, snap.phone.length < 9, !snap.agree].filter(Boolean).length;
  const wantSample = snap.needs.includes("샘플 박스");
  const attached = [files.card, files.plan].filter(Boolean).length;

  if (sent)
    return (
      <div className="ct-done" role="status">
        <span className="ct-done-ic">
          <Check />
        </span>
        <p className="pp-k">Inquiry received</p>
        <h2>파트너 문의를 받았습니다</h2>
        <p className="ct-done-d">
          {sent.company} {sent.person}님, <b>{consultTerms.reply}</b> {telFmt(sent.phone)}로 연락드리겠습니다. 번호가 틀렸다면 문의서를 한 번 더 보내 주십시오.
        </p>
        <dl className="ct-done-sum">
          <div><dt>업체 유형</dt><dd>{sent.type}</dd></div>
          <div><dt>필요한 것</dt><dd>{sent.needs.length ? sent.needs.join(" / ") : "상담 때 확인"}</dd></div>
          {sent.type !== "기타" && <div><dt>{sizeK(sent.type)}</dt><dd>{sent.size || "상담 때 확인"}</dd></div>}
          <div><dt>샘플 박스</dt><dd>{sent.samples.length ? `${sent.samples.join(", ")} (${sent.samples.length > 1 ? `${sent.samples.length}박스 중 ${sent.samples.length - 1}박스 실비` : "무료"}, 사업자 확인 뒤 약 1주 안에 발송)` : sent.needs.includes("샘플 박스") ? "종류는 상담 때 정함" : "신청 안 함"}</dd>{/* (가) PH-027 */}</div>
        </dl>
        {/* 11-19 02-11: 다음 단계는 유형에 맞게 — 시공 기사 · 하드웨어 구매 · 그 밖 */}
        <ol className="ct-next">
          {TYPES[sent.type]?.kind === "master" ? (
            <>
              <li><em>01</em><b>담당자 연락</b><span>{consultTerms.reply} 연락드립니다.</span></li>
              <li><em>02</em><b>사업자 인증</b><span>사업자등록증이나 소속 업체 승인을 확인합니다.</span></li>
              <li><em>03</em><b>교육과 평가</b><span>매월 첫째 주에 1일 과정으로 엽니다. 장소와 비용은 담당자가 연락드릴 때 안내합니다.</span>{/* (가) PH-028 */}</li>
            </>
          ) : (
            <>
              <li><em>01</em><b>담당자 연락</b><span>{consultTerms.reply} 유형별 담당자가 전화나 메일로 연락드립니다.</span></li>
              {/* 11-19 22 #31: 02 · 03 단계는 고른 것과 유형에 맞게 (가) PH-027 · PH-067 */}
              {sent.needs.includes("카탈로그 / 자료") || sent.needs.includes("샘플 박스") ? (
                <li><em>02</em><b>자료 발송</b><span>{sent.needs.includes("카탈로그 / 자료") && "카탈로그를 이메일로 보내 드립니다. "}{sent.needs.includes("샘플 박스") && `${sent.samples.length ? sent.samples.join(", ") : "샘플 박스"}는 사업자 확인 뒤 약 1주 안에 받습니다.`}</span></li>
              ) : (
                <li><em>02</em><b>필요한 것 확인</b><span>담당자가 연락드릴 때 필요한 자료를 여쭙니다.</span></li>
              )}
              {TYPES[sent.type]?.kind === "hw" ? (
                <li><em>03</em><b>견적과 공급 안내</b><span>품목과 수량을 보고 공급가와 납기를 안내합니다.</span></li>
              ) : TYPES[sent.type]?.kind === "site" ? (
                <li><em>03</em><b>견적과 도면 확인</b><span>도면을 받은 날부터 약 3일 안에 맞는 조합과 규격, 견적을 드립니다.</span></li>
              ) : TYPES[sent.type]?.kind === "factory" ? (
                <li><em>03</em><b>공급 조건 상담</b><span>판매나 생산 규모를 보고 공급 형태를 정합니다. 공급가표는 계약 단계에서 드립니다.</span></li>
              ) : (
                <li><em>03</em><b>답변</b><span>문의 내용에 맞는 담당자가 답합니다.</span></li>
              )}
            </>
          )}
        </ol>
        <div className="ct-done-acts">
          {TYPES[sent.type]?.kind === "master" ? (
            <Link href="/enterprise/master" className="btn2 btn2-fill">
              <BtnInner>OPK 마스터 안내</BtnInner>
            </Link>
          ) : (
            <Link href="/enterprise/resources" className="btn2 btn2-fill">
              <BtnInner>자료실 둘러보기</BtnInner>
            </Link>
          )}
          <Link href="/enterprise" className="pp-text">엔터프라이즈 홈</Link>
        </div>
      </div>
    );

  const fileField = (key: "card" | "plan", label: string, hint: string) => (
    <div className="ct-f">
      <span className="ct-lb">{label}</span>
      <label className={`ct-file${files[key] ? " has" : ""}`} htmlFor={`p-${key}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {files[key] ? <path d="M6 12.5l4 4 8-9" /> : <path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 15v3.5h14V15" />}
        </svg>
        <span>
          <b>{files[key] ?? "파일 선택"}</b>
          <small>{files[key] ? "다시 누르면 다른 파일로 바뀝니다" : hint}</small>
        </span>
      </label>
      <input
        id={`p-${key}`}
        name={key}
        type="file"
        className="sr-only"
        accept={key === "card" ? "image/*,.pdf" : "image/*,.pdf,.dwg,.dxf"}
        onChange={(e) => setFiles((s) => ({ ...s, [key]: e.target.files?.[0]?.name }))}
      />
    </div>
  );
  const chips = (name: string, list: readonly string[], radio = false) => (
    <div className="ct-chips">
      {list.map((v) => (
        <label key={v}>
          <input type={radio ? "radio" : "checkbox"} name={name} value={v} />
          <span>{v}</span>
        </label>
      ))}
    </div>
  );

  return (
    <div className="ct-layout">
      <form ref={form} id="pf-form" className="ct-form" onSubmit={onSubmit} onChange={read} noValidate>
        {/* 11-19 02-20: 필수 표시 안내 (전용 클래스 없음 — 최소 인라인) */}
        <p style={{ margin: "0 0 24px", fontSize: 13, opacity: 0.75 }}>{/* 11-19: 아래 01 단계와 4 → 24 띄움 */}
          <span className="req">*</span>는 꼭 입력해 주십시오.
        </p>
        {/* 01 업체 유형 */}
        <fieldset className={`ct-step${errors.type ? " invalid" : ""}`}>
          <legend className="ct-step-h">
            <span className="ct-idx">01</span>
            <span>
              <b>어떤 업체이신가요?<span className="req">*</span></b>
              <small>유형에 맞는 담당자가 연락드리고, 아래 질문도 유형에 맞게 바뀝니다. 두 가지에 해당하면 주로 하는 일을 고르십시오. 인테리어 업체는 건설과 설계 유형을 고르십시오.</small>
            </span>
          </legend>
          <div className="ct-types">
            {PARTNER_TYPES.filter((t) => t !== "기타").map((t) => {
              const m = TYPES[t];
              return (
                <label key={t} className={`ct-type${type === t ? " on" : ""}`}>
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
                  <figure>
                    <TypeIcon t={t} />
                    <i className="ct-tick"><Check /></i>
                  </figure>
                  <span className="ct-type-in">
                    <small>{m.en}</small>
                    <b>{t}</b>
                    <span>{m.desc}</span>
                  </span>
                </label>
              );
            })}
          </div>
          <div className="ct-other">
            해당하는 유형이 없나요?
            <label>
              <input type="radio" name="type" value="기타" checked={type === "기타"} onChange={() => setType("기타")} />
              <span>기타 협업 / 제휴</span>
            </label>
          </div>
          {errors.type && <p className="err">{errors.type}</p>}
        </fieldset>

        {/* 02 필요한 것 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">02</span>
            <span>
              <b>무엇이 필요하세요?</b>
              <small>여러 개 골라도 됩니다. 고른 항목을 준비해 연락드립니다.</small>
            </span>
          </legend>
          <div className="ct-needs">
            {NEEDS.map((n) => (
              <label key={n}>
                <input type="checkbox" name="need" value={n} defaultChecked={snap.needs.includes(n)} key={`${n}-${memo ?? ""}`} />
                <span>
                  <i className="ct-box"><Check /></i>
                  {n}
                </span>
              </label>
            ))}
          </div>
          {wantSample && (
            <div className="ct-f ct-samples">
              <span className="ct-lb">어떤 샘플 박스가 필요하세요? <i>첫 박스 무료, 두 번째부터 실비</i>{/* (가) PH-027 */}</span>
              <div className="ct-sample-list">
                {sampleBoxes.map((b) => (
                  <label key={b.name}>
                    <input type="checkbox" name="sample" value={b.name} />
                    <span>
                      <i className="ct-box"><Check /></i>
                      <b>{b.name}</b>
                      <small>{b.desc}</small>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        {/* 03 유형별 정보 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">03</span>
            <span>
              <b>{step3.t}</b>
              <small>{type ? step3.s : "업체 유형을 고르면 유형에 맞는 질문이 여기에 나옵니다."}</small>
            </span>
          </legend>
          <div className="ct-grid" key={kind}>
            {kind === "site" && (
              <>
                <div className="ct-f">
                  <label htmlFor="p-site">현장 / 프로젝트 이름</label>
                  <input id="p-site" name="site" type="text" placeholder="예) OO 아파트 신축 현장" />
                </div>
                <div className="ct-f">
                  <label htmlFor="p-area">현장 지역</label>
                  <input id="p-area" name="region" type="text" placeholder="예) 경기 화성시" />
                </div>
                <div className="ct-f">
                  <label htmlFor="p-volume">물량</label>
                  <input id="p-volume" name="volume" type="text" placeholder="예) 120세대, 문 240세트" />
                </div>
                <div className="ct-f">
                  <label htmlFor="p-due">납품 희망 시기</label>
                  <input id="p-due" name="due" type="text" placeholder="예) 2027년 3월" />
                </div>
              </>
            )}
            {kind === "factory" && (
              <>
                <div className="ct-f">
                  {/* (가) PH-069 1세트 = 문 1개를 다는 하드웨어 한 벌 */}
                  <label htmlFor="p-size">{isBrand ? "연 판매 규모" : "월 생산 규모"}</label>
                  <input id="p-size" name="size" type="text" placeholder={isBrand ? "예) 연 500세트" : "예) 월 300세트"} />
                </div>
                <div className="ct-f">
                  <label htmlFor="p-now">지금 쓰는 시스템</label>
                  <input id="p-now" name="current" type="text" placeholder="예) 국내 OO 하드웨어" />
                </div>
                <div className="ct-f ct-wide">
                  <span className="ct-lb">필요한 부품 <i>여러 개 선택</i></span>
                  {chips("parts", PARTS)}
                </div>
              </>
            )}
            {kind === "hw" && (
              <>
                <div className="ct-f ct-wide">
                  <span className="ct-lb">필요한 품목 <i>여러 개 선택</i></span>
                  {chips("items", HW_ITEMS)}
                </div>
                <div className="ct-f">
                  <label htmlFor="p-qty">예상 수량</label>
                  <input id="p-qty" name="qty" type="text" placeholder="예) 롤러 200개, 댐퍼 200개, 분기마다" />
                </div>
                <div className="ct-f">
                  <label htmlFor="p-ship">납품 지역</label>
                  <input id="p-ship" name="region" type="text" placeholder="예) 경기 김포 공장" />
                </div>
              </>
            )}
            {kind === "master" && (
              <>
                <div className="ct-f">
                  <label htmlFor="p-zone">활동 지역</label>
                  <input id="p-zone" name="area" type="text" placeholder="예) 경기 남부, 서울 강남" />
                </div>
                <div className="ct-f">
                  <span className="ct-lb">시공 경력</span>
                  {chips("career", CAREER, true)}
                </div>
                <div className="ct-f ct-wide">
                  <span className="ct-lb">주로 시공하는 문 <i>여러 개 선택</i></span>
                  {chips("doors", DOORS)}
                </div>
              </>
            )}
            {fileField("card", "명함", "사진 또는 PDF (없어도 됩니다)")}
            {fileField("plan", kind === "master" ? "시공 사진 / 포트폴리오" : "도면 / 자료", kind === "master" ? "이미지, PDF (없어도 됩니다)" : "PDF, 이미지, DWG, DXF (없어도 됩니다)")}
            <div className="ct-f ct-wide">
              <label htmlFor="p-memo">문의 내용</label>
              <textarea id="p-memo" name="memo" key={memo ?? ""} defaultValue={memo} placeholder={meta?.memo ?? TYPES["건설 / 설계"].memo} />
            </div>
          </div>
        </fieldset>

        {/* 04 담당자 */}
        <fieldset className="ct-step">
          <legend className="ct-step-h">
            <span className="ct-idx">04</span>
            <span>
              <b>담당자 정보</b>
              <small>회신은 연락처로 드립니다. 카탈로그와 자료는 이메일로 보내고, 이메일을 비워 두면 담당자가 연락드릴 때 받을 주소를 여쭙니다.</small>
            </span>
          </legend>
          <div className="ct-grid">
            <div className={`ct-f${errors.company ? " invalid" : ""}`}>
              {/* 11-19 22 #12: 회사가 없는 개인 기사도 적을 수 있게 */}
              <label htmlFor="p-company">{kind === "master" ? "상호나 소속 업체" : "회사 이름"}<span className="req">*</span></label>
              <input id="p-company" name="company" type="text" autoComplete="organization" placeholder={kind === "master" ? "예) OO인테리어 (없으면 본인 이름)" : "예) (주)OO도어"} aria-invalid={!!errors.company} />
              {errors.company && <p className="err">{errors.company}</p>}
            </div>
            <div className={`ct-f${errors.person ? " invalid" : ""}`}>
              <label htmlFor="p-person">{kind === "master" ? "이름" : "담당자 / 직함"}<span className="req">*</span></label>
              <input id="p-person" name="person" type="text" autoComplete="name" placeholder={kind === "master" ? "예) 홍길동" : "예) 홍길동 과장"} aria-invalid={!!errors.person} />
              {errors.person && <p className="err">{errors.person}</p>}
            </div>
            <div className={`ct-f${errors.phone ? " invalid" : ""}`}>
              <label htmlFor="p-phone">연락처<span className="req">*</span></label>
              <input id="p-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="예) 010-1234-5678" aria-invalid={!!errors.phone} />
              {errors.phone && <p className="err">{errors.phone}</p>}
            </div>
            <div className="ct-f">
              <label htmlFor="p-email">이메일 <i>자료 받을 주소</i></label>
              <input id="p-email" name="email" type="email" autoComplete="email" placeholder="예) name@company.com" />
            </div>
          </div>

          <div className={`ct-agree${errors.agree ? " invalid" : ""}`}>
            <div className="ct-agree-row">
              <label htmlFor="p-agree">
                <input id="p-agree" name="agree" type="checkbox" />
                <span className="ct-box"><Check /></span>
                <span>
                  개인정보 수집 / 이용 동의<span className="req">*</span>
                </span>
              </label>
              <button type="button" className="ct-more" aria-expanded={terms} onClick={() => setTerms((t) => !t)}>
                {terms ? "접기" : "동의 내용 보기"}
              </button>
            </div>
            {/* 11-19 02-3: 개인정보처리방침(app/(site)/privacy) 1~4조와 같은 항목 · 기간 — 고치면 두 곳 함께 */}
            {/* 11-19: 늘 그려 두고 높이만 0 → 내용 높이로 부드럽게 열고 닫음 */}
            <div className={`ct-terms-w${terms ? " open" : ""}`} aria-hidden={!terms} inert={!terms}>
              <dl className="ct-terms">
                <div><dt>수집 항목</dt><dd>업체 유형, 회사 이름, 담당자와 직함, 연락처, 이메일, 현장이나 생산 정보, 첨부 파일(명함, 도면, 시공 사진), 문의 내용 (필수: 업체 유형, 회사 이름, 담당자, 연락처)</dd></div>
                <div><dt>이용 목적</dt><dd>파트너 문의 답변, 자료와 샘플 박스 발송</dd></div>
                <div><dt>보유 기간</dt><dd>문의를 마친 날부터 {RETENTION} 안에 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다. <Link href="/privacy" target="_blank" rel="noopener">개인정보처리방침 전체 보기 ↗</Link></dd></div>{/* 11-19 22 #22: 새 탭 — 적은 내용이 사라지지 않게 */}
                <div><dt>동의 거부</dt><dd>필수 항목에 동의하지 않으면 파트너 문의를 보낼 수 없습니다. 나머지 항목은 적지 않아도 문의할 수 있습니다.</dd></div>
              </dl>
            </div>
            {errors.agree && <p className="err">{errors.agree}</p>}
          </div>
        </fieldset>

      </form>

      <aside className="ct-side">
        <div className="ct-sum">
          <div className="ct-sum-h">
            <b>문의 요약</b>
            <span className={left ? "" : "ok"}>{left ? `필수 ${left}개 남음` : "보낼 준비 완료"}</span>
          </div>
          <dl>
            <div><dt>업체 유형</dt><dd>{type || <i>아직 고르지 않음</i>}</dd></div>{/* 11-19 a-2: 요약 섬네일 뺌 — 유형은 이 줄로 */}
            <div><dt>필요한 것</dt><dd>{snap.needs.length ? snap.needs.join(" / ") : <i>아직 고르지 않음</i>}</dd></div>
            {type !== "기타" && <div><dt>{type ? sizeK(type) : "규모"}</dt><dd>{snap.size || <i>상담 때 확인</i>}</dd></div>}
            <div><dt>샘플 박스</dt><dd>{snap.samples.length ? snap.samples.join(" / ") : wantSample ? <i>종류는 상담 때 정함</i> : <i>신청 안 함</i>}</dd></div>
            <div><dt>첨부</dt><dd>{attached ? `${attached}개` : <i>없음</i>}</dd></div>
          </dl>
          <ul className="ct-req">
            <li className={type ? "ok" : ""}><Check />유형</li>
            <li className={snap.company && snap.person ? "ok" : ""}><Check />회사 / 담당자</li>
            <li className={snap.phone.length >= 9 ? "ok" : ""}><Check />연락처</li>
            <li className={snap.agree ? "ok" : ""}><Check />동의</li>
          </ul>
          {/* 11-19: 보내기 버튼은 오른쪽 요약 카드 안 — 무엇을 보내는지 보면서 누르게 (form 속성으로 왼쪽 신청서와 연결) */}
          <div className="ct-submit ct-sum-go">
            <button type="submit" form="pf-form" className="btn2 btn2-fill">
              <BtnInner>파트너 문의 보내기</BtnInner>
            </button>
            {/* (가) PH-027 샘플 박스 비용 · 기간 */}
            <p>{consultTerms.reply} 유형별 담당자가 연락드립니다. 샘플 박스는 사업자 확인 뒤 약 1주 안에 받습니다. 첫 박스는 무료이고, 두 번째 박스부터 실비를 받습니다. 실비는 보내기 전에 담당자가 금액을 알려 드립니다.</p>
          </div>
        </div>

        <div className="ct-card">
          <b className="ct-card-h">있으면 좋은 자료</b>
          <ul className="ct-prepl">
            {(meta?.prep ?? ["사업자등록증", "명함", "도면 / 물량", "희망 일정"]).map((p) => (
              <li key={p}><Check />{p}</li>
            ))}
          </ul>
        </div>

        <div className="ct-card">
          <b className="ct-card-h">상생 원칙</b>
          <ul className="ct-prepl dot">
            <li>파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 OPK 코리아가 직접 제안하지 않습니다</li>{/* (가) PH-024 */}
            <li>권장 소비자가표를 드려 파트너의 판매 가격을 지킵니다</li>{/* (가) PH-025 */}
          </ul>
          <p className="ct-contact">
            {contact.email || contact.phone ? <>이메일 / {contact.email ?? "-"}<br />전화 / {contact.phone ?? "-"}</> : "문의서를 남기면 담당자가 직접 연락드립니다." /* (가) PH-004 */}
          </p>
        </div>
      </aside>
    </div>
  );
}
