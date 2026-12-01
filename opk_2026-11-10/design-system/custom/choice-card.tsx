import type { ReactNode } from "react";
import { cx } from "./util";

/* ── ChoiceCard: 사진이 있는 하나 고르기 카드 (상담 방법 · 샘플 종류) ──
   기획 의도: 무엇을 고르는지가 사진으로 바로 보이고, 고른 것은 먹색 2px 테두리 + 체크 + 제목 진초록(칩은 회색 그대로).
   폰은 사진 88px 왼쪽 + 글 오른쪽 한 줄 카드, PC 는 사진 위 / 글 아래. 진짜 radio 라 키보드 · 화면 읽기 그대로 */
export function ChoiceCard({ name, value, checked, onChange, img, label, title, desc, meta = [] }: { name: string; value: string; checked: boolean; onChange?: (v: string) => void; img: string; label?: string; title: ReactNode; desc?: ReactNode; meta?: string[] }) {
  return (
    <label className={cx("ods-choice", checked && "is-on")}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange?.(value)} />
      <span className="ods-choice__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" />
        <i className="ods-choice__tick" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M3.5 8.5 6.5 11.5 12.5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </i>
      </span>
      <span className="ods-choice__body">
        {label && (
          <small className="ods-choice__label" aria-hidden="true">
            {label}
          </small>
        )}
        <b className="ods-choice__title">{title}</b>
        {desc && <span className="ods-choice__desc">{desc}</span>}
        {meta.length > 0 && (
          <span className="ods-choice__meta">
            {meta.map((m) => (
              <em key={m}>{m}</em>
            ))}
          </span>
        )}
      </span>
    </label>
  );
}
