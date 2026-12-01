import GCount from "@/components/g/GCount";

/**
 * 11-16 엔터프라이즈: 첫 화면(2/3 높이) 바로 아래 숫자 줄 — 화면에 들어오면 숫자가 올라감(GCount).
 * 수치는 EntGroup NUMBERS 와 같은 (가) 기준 — 본사 확정 전. (가) PH-015
 */
export type Stat = { to: number; from?: number; comma?: boolean; unit?: string; label: string; note?: string };

export default function EntStats({ items }: { items: Stat[] }) {
  return (
    <section className="est" aria-label="숫자로 보는 OPK">
      <ul className="est-row">
        {items.map((s) => (
          <li key={s.label}>
            <p className="est-v">
              <GCount to={s.to} from={s.from} comma={s.comma} ms={1800} />
              {s.unit && <span className="est-u">{s.unit}</span>}
            </p>
            <p className="est-k">{s.label}</p>
            {s.note && <p className="est-s">{s.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
