import { redirect } from "next/navigation";

/** 쇼룸은 최종 사이트맵에서 독립 메뉴(/showroom)로 이동 */
export default function OldShowroom() {
  redirect("/showroom");
}
