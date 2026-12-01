import { TBD, type Product } from "@/content/products";

const KEYS: [keyof Product["spec"], string][] = [["width", "문짝 폭"], ["thickness", "문 두께"], ["load", "문짝 하중"], ["glass", "유리"], ["damping", "감속(댐핑)"]];

export default function SpecPanel({ spec }: { spec: Product["spec"] }) {
  // 미확정 값(TBD)은 화면에서 숨김. 데이터는 그대로 둠.
  const rows = KEYS.filter(([k]) => spec[k] && spec[k] !== TBD);
  if (!rows.length) return null;
  return (
    <dl className="grid grid-cols-2 border-t border-ink md:grid-cols-5">
      {rows.map(([k, label], i) => {
        const v = spec[k];
        const m = v.match(/^([\d–~.\/ ]+)(\D*)$/);
        return (
          <div key={k} className={`border-b hairline py-7 md:border-b-0 md:px-6 ${i ? "md:border-l" : "md:pl-0"} ${i % 2 ? "pl-5 border-l md:border-l" : ""}`}>
            <dt className="text-[15px] text-stone">{label}</dt>
            <dd className="mt-4">
              {m ? (
                <span className="flex items-baseline gap-1"><span className="num text-[34px] font-semibold leading-none md:text-[44px]">{m[1].trim()}</span><span className="num text-[17px] text-graphite">{m[2]}</span></span>
              ) : (
                <span className="num text-[26px] font-semibold leading-none md:text-[30px]">{v}</span>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
