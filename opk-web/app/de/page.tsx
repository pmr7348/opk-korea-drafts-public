import { redirect } from "next/navigation";

/** OPK DE 별도 홈 없음 → 회사 > 브랜드 소개 (2026-10-16). 이전 홈 코드는 backup-before-final-sitemap.tgz에 보관 */
export default function DeHome() {
  redirect("/company/brands/opk-de");
}
