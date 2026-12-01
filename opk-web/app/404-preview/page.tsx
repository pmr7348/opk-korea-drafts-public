import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";
export const metadata: Metadata = { title: "404 미리보기", robots: { index: false } };
/** Preview of the 404 screen for the sitemap overlay. */
export default function NotFoundPreview() {
  return <NotFoundView />;
}
