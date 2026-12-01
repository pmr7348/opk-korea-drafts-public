import Link from "next/link";

/** 404 — 11-23: Next 기본 영문 화면 대신 사이트 결(직각 · OPK 토큰)로. 갈 곳 세 개 */
export const metadata = { title: "페이지를 찾을 수 없습니다 | OPK" };

export default function NotFound() {
  return (
    <main className="nf">
      <Link href="/" className="nf-logo" aria-label="OPK 홈">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/opk-logo-dark.png" alt="OPK" height={28} style={{ height: 28, width: "auto" }} />
      </Link>
      <p className="nf-code">404</p>
      <h1>찾는 페이지가 없습니다</h1>
      <p className="nf-desc">주소가 바뀌었거나 없어진 페이지예요. 아래에서 다시 찾아보세요.</p>
      <nav className="nf-links" aria-label="다른 곳으로">
        <Link href="/">홈으로 →</Link>
        <Link href="/doors">문 방식 전체 →</Link>
        <Link href="/showroom/consult">상담 신청 →</Link>
      </nav>
    </main>
  );
}
