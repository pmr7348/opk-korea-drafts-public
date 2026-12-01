"use client";

import Link from "next/link";
import { useState } from "react";
import { PARTNER_TYPES, sampleBoxes } from "@/content/site";

/** 파트너 문의서 — 상담 신청서(ConsultForm)와 같은 모양(.cf): 왼쪽 묶음 이름 · 오른쪽 큰 칸 두 줄 · 동의 표 · 가운데 버튼 */
export default function PartnerForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<{ card?: string; plan?: string }>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!f.get("type")) er.type = "업체 유형을 골라 주세요.";
    if (!String(f.get("company") ?? "").trim()) er.company = "회사 이름을 적어 주세요.";
    if (!String(f.get("person") ?? "").trim()) er.person = "담당자 이름을 적어 주세요.";
    if (String(f.get("phone") ?? "").replace(/[^0-9]/g, "").length < 9) er.phone = "연락받을 번호를 숫자로 적어 주세요.";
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
        <p>담당자가 확인 후 연락드립니다. (시안 화면 · 실제 접수는 연결 전입니다)</p>
        <div className="cf-done-acts">
          <Link href="/enterprise" className="btn btn-dark">엔터프라이즈로</Link>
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
                  <input type="radio" name="type" value={t} />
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
            <input id="p-company" name="company" type="text" autoComplete="organization" placeholder="회사 이름" />
            {errors.company && <p className="err">{errors.company}</p>}
          </div>
          <div className={`cf-field${errors.person ? " invalid" : ""}`}>
            <label htmlFor="p-person">
              담당자<span className="req">*</span>
            </label>
            <input id="p-person" name="person" type="text" autoComplete="name" placeholder="담당자 이름" />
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
            <textarea id="p-memo" name="memo" placeholder="현장 규모, 필요한 문 방식 · 수량, 받고 싶은 자료 등을 적어 주세요." />
          </div>
        </div>
      </div>

      <div className="cf-sec">
        <h3>개인정보 수집 · 이용 동의</h3>
        <div>
          <table className="cf-table">
            <tbody>
              <tr><th scope="row">수집 항목</th><td>회사 이름 · 담당자 · 연락처 · 이메일 · 첨부 파일</td></tr>
              <tr><th scope="row">이용 목적</th><td>파트너 문의 응대 · 자료 · 샘플 발송</td></tr>
              <tr><th scope="row">보유 기간</th><td>문의 처리 후 지체 없이 파기</td></tr>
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
        <button type="submit" className="btn btn-dark">
          문의 보내기
        </button>
      </div>
    </form>
  );
}
