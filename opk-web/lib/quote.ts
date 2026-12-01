import { z } from "zod";

/** 문의 유형 — 견적(기업 상담 포함) · 기술 상담(도면 · 현장 사진) · 자료 요청(자료실 · 도어 상세) · 대량 공급. 쇼룸 방문은 /showroom#visit 폼 */
export const INQUIRY_TYPES = [
  { value: "quote", label: "견적" },
  { value: "tech", label: "기술 상담" },
  { value: "resource", label: "자료 요청" },
  { value: "bulk", label: "대량 공급" },
] as const;

export const INDUSTRIES = ["시공사", "건설사", "인테리어", "설계사", "기타"] as const;
export const REGIONS = ["서울", "경기", "인천", "강원", "충청", "전라", "경상", "제주"] as const;

export const quoteSchema = z.object({
  type: z.enum(["quote", "tech", "resource", "bulk"]),
  industry: z.enum(INDUSTRIES, { message: "업종을 골라 주세요" }),
  region: z.enum(REGIONS, { message: "지역을 골라 주세요" }),
  company: z.string().min(1, "회사명을 입력해 주세요"),
  name: z.string().min(1, "담당자 이름을 입력해 주세요"),
  phone: z.string().regex(/^[0-9\-+ ]{9,}$/, "연락처를 숫자로 9자리 이상 입력해 주세요"),
  email: z.string().email("이메일 주소를 name@company.com 형식으로 입력해 주세요").or(z.literal("")),
  product: z.string().optional(),
  variant: z.string().optional(),
  units: z.string().optional(),
  width: z.string().optional(),
  height: z.string().optional(),
  rail: z.string().optional(),
  message: z.string().optional(),
  agree: z.literal(true, { message: "개인정보 수집·이용에 동의해 주세요" }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
