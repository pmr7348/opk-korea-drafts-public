"use client";

import Link from "next/link";
import { SubCta } from "@/components/site/SubBtn";
import { useEffect, useState } from "react";
import { PARTNER_TYPES, sampleBoxes } from "@/content/site";

/** 파트너 문의서 — 상담 신청서(ConsultForm)와 같은 모양(.cf): 왼쪽 묶음 이름 · 오른쪽 큰 칸 두 줄 · 동의 표 · 가운데 버튼 */
export default function PartnerForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<{ card?: string; plan?: string }>({});
  // ?type= · ?memo= — 엔터프라이즈 유형 카드 · 자료실 「먼저 받기」에서 넘어옴 (페이지를 정적으로 두려고 브라우저에서 읽음)
  const [pre, setPre] = useState<{ type?: string; memo?: string }>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setPre({ type: q.get("type") ?? undefined, memo: q.get("memo") ?? undefined });
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!f.get("type")) er.type = "업체 유형을 골라 주세요.";
    if (!String(f.get("company") ?? "").trim()) er.company = "회사 이름을 적어 주세요.";
    if (!String(f.get("person") ?? "").trim()) er.person = "담당자 이름을 적어 주세요.";
    if (String(f.get("phone") ?? "").replace(/[^0-9]/g, "").length < 9) er.phone = "연락받을 번호를 숫자로 적어 주세요. 예: 010-1234-5678, 02-123-4567";
    if (!f.get("agree")) er.agree = "개인정보 수집 · 이용에 동의해 주세요.";
    setErrors(er);
    if (!Object.keys(er).length) {
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (sent)
    return (
      <div className="cf-done" role="status">
        <h2>파트너 문의를 받았습니다</h2>
        <p>담당자가 확인한 뒤 연락드립니다. 자료 · 샘플 박스는 업체 확인 뒤 보내 드립니다.</p>
        <div className="cf-done-acts">
          <SubCta href="/enterprise">엔터프라이즈 홈</SubCta>
        </div>
      </div>
    );

  const fileField = (key: "card" | "plan", label: string, hint: string) => (
    <div className="cf-field">
      <label htmlFor={`p-${key}`}>{label}</label>
      <label className="cf-file" htmlFor={`p-${key}`}>
        <span>{files[key] ?? hint}</span>
        <b>파일 선택</b>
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

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <p className="cf-req-note">
        <span className="req">*</span> 표시는 꼭 적어 주세요
      </p>

      <div className="cf-sec">
        <h3>업체 정보</h3>
        <div className="cf-grid">
          <fieldset className={`cf-field cf-wide${errors.type ? " invalid" : ""}`}>
            <legend>
              업체 유형<span className="req">*</span>
            </legend>
            <div className="cf-chips">
              {PARTNER_TYPES.map((t) => (
                <label key={t}>
                  <input type="radio" name="type" value={t} defaultChecked={pre.type === t} key={`${t}-${pre.type}`} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            {errors.type && <p className="err">{errors.type}</p>}
          </fieldset>
          <div className={`cf-field${errors.company ? " invalid" : ""}`}>
            <label htmlFor="p-company">
              회사 이름<span className="req">*</span>
            </label>
            <input id="p-company" name="company" type="text" autoComplete="organization" placeholder="예: (주)OO도어" />
            {errors.company && <p className="err">{errors.company}</p>}
          </div>
          <div className={`cf-field${errors.person ? " invalid" : ""}`}>
            <label htmlFor="p-person">
              담당자<span className="req">*</span>
            </label>
            <input id="p-person" name="person" type="text" autoComplete="name" placeholder="예: 홍길동 과장" />
            {errors.person && <p className="err">{errors.person}</p>}
          </div>
          <div className={`cf-field${errors.phone ? " invalid" : ""}`}>
            <label htmlFor="p-phone">
              연락처<span className="req">*</span>
            </label>
            <input id="p-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" />
            {errors.phone && <p className="err">{errors.phone}</p>}
          </div>
          <div className="cf-field">
            <label htmlFor="p-email">이메일</label>
            <input id="p-email" name="email" type="email" autoComplete="email" placeholder="name@company.com" />
          </div>
        </div>
      </div>

      <div className="cf-sec">
        <h3>첨부 · 샘플</h3>
        <div className="cf-grid">
          {fileField("card", "명함 첨부", "사진 또는 PDF")}
          {fileField("plan", "도면 첨부", "PDF · 이미지 · DWG (없어도 됩니다)")}
          <fieldset className="cf-field cf-wide">
            <legend>샘플 박스 신청 (업체 확인 후 발송)</legend>
            <div className="cf-chips">
              {sampleBoxes.map((b) => (
                <label key={b.name}>
                  <input type="checkbox" name="sample" value={b.name} />
                  <span>{b.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="cf-field cf-wide">
            <label htmlFor="p-memo">문의 내용</label>
            <textarea id="p-memo" name="memo" key={pre.memo ?? ""} defaultValue={pre.memo} placeholder="예: OO 현장 120세대 · 퍼펙트 슬라이딩 120세트 · 납품 희망 2027년 3월 · 카탈로그 요청" />
          </div>
        </div>
      </div>

      <div className="cf-sec">
        <h3>개인정보 수집 · 이용 동의</h3>
        <div>
          <table className="cf-table">
            <tbody>
              <tr><th scope="row">수집 항목</th><td>업체 유형 · 회사 이름 · 담당자 · 연락처 · 이메일 · 첨부 파일 · 문의 내용</td></tr>
              <tr><th scope="row">이용 목적</th><td>파트너 문의 답변 · 자료 · 샘플 박스 발송</td></tr>
              <tr><th scope="row">보유 기간</th><td>문의가 끝나면 바로 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다.</td></tr>
            </tbody>
          </table>
          <div className={`cf-field${errors.agree ? " invalid" : ""}`}>
            <label className="cf-agree" htmlFor="p-agree">
              <input id="p-agree" name="agree" type="checkbox" />
              <span>
                위 내용에 동의합니다. <Link href="/privacy">개인정보처리방침 보기</Link>
              </span>
            </label>
            {errors.agree && <p className="err">{errors.agree}</p>}
          </div>
        </div>
      </div>

      <div className="cf-submit">
        <SubCta>파트너 문의</SubCta>
      </div>
    </form>
  );
}
