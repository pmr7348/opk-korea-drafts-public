import Link from "next/link";

/**
 * 11-18: 엔터프라이즈 첫 화면 — gak 서브페이지 첫 화면(SubHead .subh-a, /enterprise/partners)과 같은 결:
 * 사진을 화면 가득(헤더 뒤까지) · 가운데 흰 글 묶음(큰 영문 + 초록 마침표 · 제목 · 설명 · 작은 정보 · 버튼).
 * 사진 여러 장은 천천히 바뀜(CSS만). 글자 크기는 다솜 기준. 스타일 app/(site)/ent-paths.css 「.eh」
 */
export default function EntHead({
  slides,
  en,
  title,
  desc,
  meta,
  cta,
}: {
  slides: string[];
  en: string;
  title: React.ReactNode;
  desc: string;
  meta: { k: string; v: string }[];
  cta: { href: string; label: string };
}) {
  return (
    <header className="eh" style={{ ["--n" as string]: slides.length }}>
      <figure className="eh-photo" aria-hidden="true">
        {slides.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={s} alt="" style={{ ["--i" as string]: i }} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />
        ))}
      </figure>
      <div className="eh-text">
        <p className="eh-word" data-rv aria-hidden="true">
          <span>{en}</span>
          <i>.</i>
        </p>
        <h1 className="eh-title" data-rv>
          {title}
        </h1>
        <div className="eh-side" data-rv>
          <p className="eh-desc">{desc}</p>
          <dl className="eh-meta">
            {meta.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
          <p className="eh-cta">
            <Link href={cta.href}>
              {cta.label}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </p>
        </div>
      </div>
    </header>
  );
}
