import Link from "next/link";
import { withLang } from "@/lib/lang";

/** 언어 복사본에서 next/link 대신 쓰임(scripts/i18n-gen.cjs) — 사이트 안 주소 앞에 /en · /zh */
export default function LangLink(props: React.ComponentProps<typeof Link>) {
  const { href, ...rest } = props;
  return <Link href={typeof href === "string" ? withLang(href) : href} {...rest} />;
}
