import type { Metadata } from "next";
import Link from "next/link";
import { enterpriseNav, resources } from "@/content/site";
import SubHead from "@/components/site/SubHead";

export const metadata: Metadata = { title: "자료실 | OPK 엔터프라이즈" };

/** 자료실 — 게시판형 목록: 머리 → 분류 · 개수 → 굵은 선 아래 줄 목록. */
export default function ResourcesPage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "자료실", href: "/enterprise/resources" }]}
        tabs={enterpriseNav}
        current="/enterprise/resources"
        en="Resources"
        title="자료실"
        desc="카탈로그 · 시공 방법 · 교육 자료를 로그인 없이 받을 수 있습니다. 자료는 준비되는 대로 올립니다."
      />
      <section className="bd">
        <p className="dl-count">
          전체 <b>{resources.length}</b>건
        </p>
        <table className="bd-table">
          <thead>
            <tr>
              <th scope="col">번호</th>
              <th scope="col">분류</th>
              <th scope="col">자료</th>
              <th scope="col">형식</th>
              <th scope="col">받기</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((r, i) => (
              <tr key={r.title}>
                <td className="n">{resources.length - i}</td>
                <td><span className="bd-cat">{r.cat}</span></td>
                <td className="t">{r.title}</td>
                <td>{r.format}</td>
                <td>{r.ready ? <a className="sbx-link">내려받기</a> : <span className="bd-wait">준비 중</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="bd-foot">
          <p>찾는 자료가 없나요? 파트너 문의에 적어 주시면 보내 드립니다.</p>
          <Link href="/enterprise/contact" className="sbx-more">
            자료 요청하기 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
