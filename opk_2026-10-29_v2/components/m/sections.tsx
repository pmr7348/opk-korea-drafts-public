/**
 * Mars 컨셉 (2026-10-28 v2, marsbranding.com/expertise/branding 참고) — 큰 묶음 4개 = 세로 초록 띠 4개.
 * 아이콘은 각 묶음을 선 하나로 그린 기호 (Mars의 분야별 선 아이콘처럼): 도어 = 겹쳐 밀리는 두 짝, 브랜드 = 롤러(o),
 * 쇼룸 = 문틀 아치, 엔터프라이즈 = 겹친 레일 세 줄.
 */
import { enterpriseNav, nav } from "@/content/site";

export type Section = { key: string; label: string; en: string; href: string; children: { label: string; href: string }[] };

const kids = (href: string) => nav.find((n) => n.href === href)?.children ?? [];

export const SECTIONS: Section[] = [
  { key: "doors", label: "도어", en: "Doors", href: "/doors", children: kids("/doors") },
  { key: "brand", label: "브랜드", en: "Brand", href: "/brand", children: kids("/brand") },
  { key: "showroom", label: "쇼룸", en: "Showroom", href: "/showroom", children: kids("/showroom") },
  { key: "enterprise", label: "엔터프라이즈", en: "Enterprise", href: "/enterprise", children: enterpriseNav },
];

export const sectionOf = (path: string) => SECTIONS.find((s) => path === s.href || path.startsWith(s.href + "/")) ?? null;

export function SectionIcon({ k, size = 30 }: { k: string; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.2, "aria-hidden": true } as const;
  if (k === "doors")
    return (
      <svg {...p}>
        <rect x="5" y="4" width="13" height="24" rx="1.5" />
        <rect x="13" y="4" width="13" height="24" rx="1.5" />
        <path d="M15.5 14v4M23.5 14v4" />
      </svg>
    );
  if (k === "brand")
    return (
      <svg {...p}>
        <circle cx="16" cy="16" r="12" />
        <circle cx="16" cy="16" r="5.5" />
        <ellipse cx="16" cy="16" rx="12" ry="4.5" />
      </svg>
    );
  if (k === "showroom")
    return (
      <svg {...p}>
        <path d="M6 28V14a10 10 0 0 1 20 0v14" />
        <path d="M11 28V15a5 5 0 0 1 10 0v13" />
        <path d="M3 28h26" />
      </svg>
    );
  return (
    <svg {...p}>
      <rect x="4" y="6" width="24" height="6" rx="3" />
      <rect x="4" y="13" width="24" height="6" rx="3" />
      <rect x="4" y="20" width="24" height="6" rx="3" />
    </svg>
  );
}
