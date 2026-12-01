import type { Metadata } from "next";
import X3DHome from "@/components/site/X3DHome";

export const metadata: Metadata = { title: "퍼펙트 슬라이딩 3D로 보기 | OPK" };

export default function ExperiencePage() {
  return <X3DHome />;
}
