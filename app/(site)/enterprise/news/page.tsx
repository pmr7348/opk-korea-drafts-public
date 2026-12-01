import { redirect } from "next/navigation";

/** 엔터프라이즈 › 뉴스는 브랜드 › OPK 소식으로 (기획과 같음) */
export default function EnterpriseNewsMoved() {
  redirect("/brand/news");
}
