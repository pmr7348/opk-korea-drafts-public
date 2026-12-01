import { redirect } from "next/navigation";

/** 11-16: 뉴스는 브랜드 › OPK 소식으로 옮김 — 예전 주소로 들어오면 넘김 */
export default function EnterpriseNewsMoved() {
  redirect("/brand/news");
}
