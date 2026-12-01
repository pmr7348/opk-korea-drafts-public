"use client";

import Link from "next/link";
import { SubCta, SubLink } from "@/components/site/SubBtn";
import { useEffect, useState } from "react";
import { consultTerms, liveMethods, SPACES } from "@/content/site";

const PURPOSES = ["쇼룸 방문", "전화 상담", "집에서 실측 상담"] as const;
const TIMES = ["오전", "오후", "상관없음"] as const;

/**
 * 방문 · 상담 신청서 — 천만문화재단 1:1 문의(chunman.or.kr/inquiry)처럼
 * 왼쪽에 묶음 이름, 오른쪽에 큰 글씨 칸(라벨 위 · 네모 칸)을 두 줄씩. 맨 아래 동의 표 + 가운데 신청 버튼.
 */
export default function ConsultForm() {
  // 「이 구성으로 상담 신청」에서 넘어온 ?door= · ?opts= (페이지를 정적으로 두려고 브라우저에서 읽음)
  const [door, setDoor] = useState<string>();
  const [opts, setOpts] = useState<string>();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setDoor(q.get("door") ?? undefined);
    setOpts(q.get("opts") ?? undefined);
  }, []);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!String(f.get("name") ?? "").trim()) er.name = "이름을 적어 주세요.";
    const phone = String(f.get("phone") ?? "").replace(/[^0-9]/g, "");
    if (phone.length < 9) er.phone = "연락받을 번호를 숫자로 적어 주세요. 예: 010-1234-5678";
    if (!f.get("agree")) er.agree = "개인정보 수집 · 이용에 동의해 주세요.";
    setErrors(er);
    if (Object.keys(er).length === 0) {
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (sent)
    return (
      <div className="cf-done" role="status">
        <h2>신청을 받았습니다</h2>
        <p>담당자가 확인한 뒤 연락드립니다 ({consultTerms.reply}).</p>
        <div className="cf-done-acts">
          <SubCta href="/">홈으로</SubCta>
          <SubLink href="/doors">도어 더 보기</SubLink>
        </div>
      </div>
    );

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <p className="cf-req-note">
        <span className="req">*</span> 표시는 꼭 적어 주세요
      </p>

      {door && (
        <div className="cf-sec">
          <h3>고른 문</h3>
          <div className="cf-picked">
            <b>{door}</b>
            {opts && <p>{opts}</p>}
            <input type="hidden" name="door" value={door} />
            <input type="hidden" name="opts" value={opts ?? ""} />
          </div>
        </div>
      )}

      <div className="cf-sec">
        <h3>연락받을 분</h3>
        <div className="cf-grid">
          <div className={`cf-field${errors.name ? " invalid" : ""}`}>
            <label htmlFor="c-name">
              이름<span className="req">*</span>
            </label>
            <input id="c-name" name="name" type="text" autoComplete="name" placeholder="예: 홍길동" aria-invalid={!!errors.name} />
            {errors.name && <p className="err">{errors.name}</p>}
          </div>
          <div className={`cf-field${errors.phone ? " invalid" : ""}`}>
            <label htmlFor="c-phone">
              연락처<span className="req">*</span>
            </label>
            <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" aria-invalid={!!errors.phone} />
            {errors.phone && <p className="err">{errors.phone}</p>}
          </div>
          <div className="cf-field">
            <label htmlFor="c-region">지역</label>
            <input id="c-region" name="region" type="text" placeholder="예: 서울 마포구" />
          </div>
        </div>
      </div>

      <div className="cf-sec">
        <h3>상담 방법</h3>
        <div className="cf-grid">
          <fieldset className="cf-field cf-wide">
            <legend>
              어떻게 상담받으실까요?<span className="req">*</span>
            </legend>
            <div className="cf-radios">
              {PURPOSES.map((p, i) => (
                <label key={p}>
                  <input type="radio" name="purpose" value={p} defaultChecked={i === 0} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="cf-field">
            <label htmlFor="c-date">희망 날짜</label>
            <input id="c-date" name="date" type="date" />
          </div>
          <fieldset className="cf-field">
            <legend>희망 시간</legend>
            <div className="cf-radios">
              {TIMES.map((t, i) => (
                <label key={t}>
                  <input type="radio" name="time" value={t} defaultChecked={i === 2} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="cf-sec">
        <h3>달고 싶은 문</h3>
        <div className="cf-grid">
          <fieldset className="cf-field cf-wide">
            <legend>문을 달 공간 (여러 개 선택)</legend>
            <div className="cf-chips">
              {SPACES.map((s) => (
                <label key={s}>
                  <input type="checkbox" name="space" value={s} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {!door && (
            <div className="cf-field">
              <label htmlFor="c-method">관심 있는 문 방식</label>
              <select id="c-method" name="method" defaultValue="">
                <option value="">아직 모르겠어요</option>
                {liveMethods.map((m) => (
                  <option key={m.slug} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="cf-field cf-wide">
            <label htmlFor="c-memo">하고 싶은 말</label>
            <textarea id="c-memo" name="memo" placeholder="공사 일정이나 문 달 곳의 크기를 편하게 적어 주세요. 사진은 담당자가 연락드릴 때 받아요." />
          </div>
        </div>
      </div>

      <div className="cf-sec cf-agree-sec">
        <h3>개인정보 수집 · 이용 동의</h3>
        <div>
          <table className="cf-table">
            <tbody>
              <tr>
                <th scope="row">수집 항목</th>
                <td>이름 · 연락처 · 지역 · 상담 방법 · 희망 일정 · 관심 공간 · 문 방식 · 하고 싶은 말 (필수: 이름 · 연락처)</td>
              </tr>
              <tr>
                <th scope="row">이용 목적</th>
                <td>쇼룸 방문 · 상담 일정 안내</td>
              </tr>
              <tr>
                <th scope="row">보유 기간</th>
                <td>상담이 끝나면 바로 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다.</td>
              </tr>
            </tbody>
          </table>
          <div className={`cf-field${errors.agree ? " invalid" : ""}`}>
            <label className="cf-agree" htmlFor="c-agree">
              <input id="c-agree" name="agree" type="checkbox" />
              <span>
                위 내용에 동의합니다. <Link href="/privacy">개인정보처리방침 보기</Link>
              </span>
            </label>
            {errors.agree && <p className="err">{errors.agree}</p>}
          </div>
        </div>
      </div>

      <div className="cf-submit">
        <SubCta>상담 신청</SubCta>
      </div>
    </form>
  );
}
