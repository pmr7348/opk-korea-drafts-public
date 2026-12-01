/** 폼 오류 · 완료 위치로 화면을 옮김 — 부드러운 스크롤(Lenis)이 있으면 그걸로, 헤더 높이만큼 띄움 (QA 11-23 폼 #1 #2) */
export function scrollToEl(el: Element | null, gap = 24) {
  if (!el) return;
  const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 60;
  const y = el.getBoundingClientRect().top + window.scrollY - hh - gap;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(y, { duration: 0.8 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

/** 연락처 · 이메일 형식 (QA 11-23 showroom-consult#6 · enterprise-contact#7) — 글자가 섞이면 오류, 0 으로 시작하는 9~11자리 */
export function phoneError(raw: string) {
  const v = raw.trim();
  if (!v) return "연락받을 번호를 적어 주세요.";
  if (/[^0-9\-\s()+]/.test(v)) return "번호는 숫자와 - 만 적어 주세요. 예: 010-1234-5678";
  const d = v.replace(/[^0-9]/g, "");
  if (d.length < 9 || d.length > 11 || !d.startsWith("0")) return "번호 자릿수를 확인해 주세요. 예: 010-1234-5678";
  return "";
}
export function emailError(raw: string) {
  const v = raw.trim();
  if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "이메일 형식을 확인해 주세요. 예: name@company.com";
  return "";
}

/** 첫 오류 칸으로 옮기고 포커스(키보드가 화면을 다시 밀지 않게 preventScroll) */
export function focusFirstError(form: HTMLFormElement | null) {
  const bad = form?.querySelector(".invalid, [data-invalid]:not(input)");
  if (!bad) return;
  scrollToEl(bad);
  const input = bad.querySelector<HTMLElement>("input:not([type=hidden]), textarea, select");
  window.setTimeout(() => input?.focus({ preventScroll: true }), 450);
}

/** 폼 접수(가) — /api/inquiry 로 보내고 접수 번호를 받음. 파일은 보내지 않음(이름만) */
export async function sendInquiry(kind: "consult" | "partner", form: HTMLFormElement): Promise<string> {
  const fd = new FormData(form);
  const data: Record<string, string | string[]> = { kind };
  for (const [k, v] of fd.entries()) {
    const val = typeof v === "string" ? v : v.name;
    if (!val) continue;
    data[k] = k in data ? ([] as string[]).concat(data[k] as string, val) : val;
  }
  try {
    const r = await fetch("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    const j = (await r.json()) as { id?: string };
    return j.id ?? "";
  } catch {
    return "";
  }
}
