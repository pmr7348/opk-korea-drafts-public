import Link from "next/link";
import { RING_D, RINGS, RINGS_VB } from "@/components/mo/rings";
import { SubCta } from "./SubBtn";

/** 왼쪽 위 모서리 포인트 — 홈 「여덟 가지 방식」의 고리 패턴(Asset 1.svg) 한쪽을 옅게, 빽빽한 쪽이 모서리로 (10-29 PM) */
function RingCorner() {
  return (
    <svg className="sm-corner" viewBox={`0 0 ${RINGS_VB.w} ${RINGS_VB.h}`} aria-hidden="true">
      <defs>
        <path id="sm-ring" d={RING_D} />
      </defs>
      {RINGS.map(([cx, cy, r, g], i) => (
        <use key={i} href="#sm-ring" transform={`translate(${cx} ${cy}) rotate(${g - 90}) scale(${r})`} />
      ))}
    </svg>
  );
}

/**
 * 서브페이지 머리 — 10-29 v2 (홈 motoya 결 · 문 도면 서브 메뉴와 같은 말):
 *  윗줄: 작은 경로 「Home / 도어 / 포켓도어」 · 같은 묶음 페이지 = 작은 고리 + 지금 페이지만 괄호 · 초록
 *  영문 라벨(Satoshi) → 굵은 큰 한글 제목(홈 첫 화면 결) → 설명 + 「상담 신청」 원 화살표
 *  정보 줄(meta)은 노티스처럼 한 줄씩(초록 번호 · 이름 · 값). 예전(편집 디자인) 머리: _assets/legacy-pages/v6/SubHead-1029.tsx.txt
 */
export type SubTab = { label: string; href: string };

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
  return (
    <header className="sm-head">
      <RingCorner />
      <div className="sm-top" data-rv>
        <nav className="sm-crumbs" aria-label="현재 위치">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <Link key={c.href + c.label} href={c.href} aria-current={c.href === current ? "page" : undefined}>
              {c.label}
            </Link>
          ))}
        </nav>
        {tabs && (
          <nav className="sm-tabs" aria-label="같은 묶음 페이지">
            {tabs.map((t, i) => {
              const on = t.href === current;
              return (
                <Link key={t.href + t.label} href={t.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
                  <svg viewBox="-1.2 -1.2 2.4 2.4" aria-hidden="true">
                    <path d={RING_D} />
                  </svg>
                  <b aria-hidden="true">(</b>
                  <span>
                    <em>{String(i + 1).padStart(2, "0")}</em> {t.label}
                  </span>
                  <b aria-hidden="true">)</b>
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      <p className="mo-label sm-en" data-rv>
        {en}
      </p>
      <div className="sm-main">
        <h1 className="sm-h1" data-rv style={{ ["--d" as string]: ".08s" }}>
          {title}
        </h1>
        <div className="sm-main-r" data-rv style={{ ["--d" as string]: ".16s" }}>
          {desc && <p className="sm-desc">{desc}</p>}
          {/* 서브 버튼 한 모양 = 밑줄 글자 링크 (10-29 PM) */}
          {/* 엔터프라이즈(B2B)는 파트너 문의 · 상담 신청 · 개인정보처리방침 페이지에는 숨김 (11/05 PM) */}
          {current.startsWith("/enterprise") ? (
            current !== "/enterprise/contact" && <SubCta href="/enterprise/contact">파트너 문의</SubCta>
          ) : (
            current !== "/showroom/consult" && current !== "/privacy" && <SubCta href="/showroom/consult">상담 신청</SubCta>
          )}
        </div>
      </div>

      {meta && (
        <dl className="sm-meta">
          {meta.map((m, i) => (
            <div key={m.k} data-rv style={{ ["--d" as string]: `${0.2 + i * 0.07}s` }}>
              <dt>
                <em>{String(i + 1).padStart(2, "0")}</em>
                {m.k}
              </dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
