import Link from "next/link";
import Btn from "@/components/r/Btn";
import GTitle from "@/components/g/GTitle";

/**
 * 서브페이지 머리 — v3 (nice.co.kr 결, 4칸 격자):
 *  윗줄: 경로(1~2칸) · 같은 묶음 페이지 목록(3~4칸, 지금 페이지 = 초록 네모 점)
 *  아주 큰 영문 페이지 이름(1칸에서 시작)
 *  큰 한글 제목(1~2칸) | 설명 + 상담 신청 버튼(3~4칸)
 *  정보 줄(meta) = 칸마다 하나씩, 위 1px 선. 아래 경계에 초록 십자 표시
 * v2(Mars 롤러 띠) 버전: _assets/legacy-pages/v3/SubHead-v2.tsx.txt
 */
export type SubTab = { label: string; href: string };

/** 첫 화면 버튼 — 페이지 성격에 맞게 (QA 11-23 enterprise#1 · showroom-consult#4 · privacy#2)
 *  엔터프라이즈 쪽 = 파트너 문의, 신청서 페이지 = 아래 신청서로, 방침 문서 = 버튼 없음 */
function ctaFor(current: string): SubTab | null {
  if (current === "/privacy") return null;
  if (current === "/showroom/consult") return { label: "신청서 바로 쓰기", href: "#form" };
  if (current === "/enterprise/contact") return { label: "문의서 바로 쓰기", href: "#form" };
  if (current.startsWith("/enterprise")) return { label: "파트너 문의", href: "/enterprise/contact" };
  return { label: "상담 신청", href: "/showroom/consult" };
}

export default function SubHead({
  crumbs,
  tabs,
  current,
  en,
  title,
  desc,
  meta,
}: {
  crumbs: SubTab[];
  tabs?: SubTab[];
  current: string;
  en: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  meta?: { k: string; v: React.ReactNode }[];
  img?: string;
}) {
  const cta = ctaFor(current);
  return (
    <header className="sg-head">
      <div className="g4 sg-head-top">
        <nav className="sg-crumbs" aria-label="현재 위치">
          <Link href="/">홈</Link>
          {crumbs.map((c) => (
            <Link key={c.href + c.label} href={c.href} aria-current={c.href === current ? "page" : undefined}>
              {c.label}
            </Link>
          ))}
        </nav>
        {tabs && (
          <ul className="sg-tabs">
            {tabs.map((t) => (
              <li key={t.href + t.label}>
                <Link href={t.href} aria-current={t.href === current ? "page" : undefined}>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <GTitle as="p" className="sg-word" lines={[en]} />
      <div className="g4 sg-head-main">
        <GTitle as="h1">{title}</GTitle>
        <div className="sg-head-r">
          {desc && <p className="sg-desc">{desc}</p>}
          {cta && <Btn href={cta.href}>{cta.label}</Btn>}
        </div>
      </div>
      {meta && (
        <dl className="g4 sg-meta">
          {meta.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
