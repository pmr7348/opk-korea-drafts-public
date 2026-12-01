/** "천장 홈 *18mm*" → 별표 부분만 <em>(로고 초록) */
export function Hi({ s }: { s: string }) {
  return (
    <>
      {s.split("*").map((t, i) => (i % 2 ? <em key={i}>{t}</em> : t))}
    </>
  );
}

/** 괄호 말 — 굵은 검은 괄호 + 글자 (motoya 의 「(学びの機会)」). img 가 있으면 괄호 안에 글자 대신 3D 부품 그림 */
export default function Paren({ children, img, className = "" }: { children?: React.ReactNode; img?: string; className?: string }) {
  return (
    <span className={`mo-paren${img ? " has-img" : ""} ${className}`}>
      <b aria-hidden="true">(</b>
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="mo-paren-img" src={img} alt="" loading="lazy" />
      ) : (
        <span className="mo-paren-t">{typeof children === "string" ? <Hi s={children} /> : children}</span>
      )}
      <b aria-hidden="true">)</b>
    </span>
  );
}
