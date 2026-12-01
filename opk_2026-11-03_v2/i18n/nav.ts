import { usePathname as useNextPathname } from "next/navigation";
import { stripLang } from "@/lib/lang";

/** 언어 복사본에서 next/navigation 대신 쓰임(scripts/i18n-gen.cjs) — usePathname 은 앞 /en · /zh 를 뗀 주소를 돌려줌(「/」 비교 등이 그대로 맞게) */
export * from "next/navigation";
export function usePathname() {
  const p = useNextPathname();
  return p == null ? p : stripLang(p);
}
