import Link from "next/link";
import { consultTerms, entPartners, entProcess } from "@/content/site";
import { SubSecHead } from "@/components/site/sub";
import { thumb } from "@/components/site/thumb";
import Btn from "@/components/r/Btn";

/**
 * 11-23 기획(dasom-v2) 엔터프라이즈 구간을 v3 결로 — B2B 하십시오체.
 * EntPaths(어떤 파트너이신가요? 5유형) · EntCompare(OPK를 쓰기 전과 후) · EntSteps(문의부터 첫 납품까지 다섯 단계)
 * 최소 주문 · 시공비 · 앱 출시는 가 데이터 (PH-021 · PH-055)
 */
const G = "/media/generated";
const Q = (t: string) => `/enterprise/contact?${new URLSearchParams({ type: t })}`;

export const ENT_PATHS = [
  { key: "brand", en: "Brand Partner", title: "문 브랜드", who: entPartners[0].who, get: [...entPartners[0].get, "최소 주문: 연 300세트"], img: `${G}/ent-kit.webp`, type: "문 브랜드" },
  { key: "factory", en: "Door Factory", title: "문 제작 공장", who: entPartners[1].who, get: [...entPartners[1].get, "최소 주문: 월 50세트"], img: `${G}/ent-sample-fg.webp`, type: "문 제작 공장" },
  { key: "builder", en: "Builder / Architect", title: "건설 / 설계", who: entPartners[2].who, get: [...entPartners[2].get, "최소 주문: 현장 물량별 협의"], img: `${G}/ent-builder.webp`, type: "건설 / 설계" },
  { key: "hardware", en: "Hardware Buyer", title: "하드웨어 구매", who: entPartners[3].who, get: [...entPartners[3].get, "최소 주문: 부품 코드별 1박스"], img: `${G}/ent-sample-hw.webp`, type: "하드웨어 구매" },
  { key: "master", en: "Installer", title: "시공 기사", who: "OPK 문을 시공할 기사와 시공 업체", get: ["OPK 시공 교육 / 평가", "앱으로 주문 배정 (2027년 상반기 출시 예정)", "시공비: 방식별 정액 시공비표"], img: `${G}/ent-master.webp`, type: "시공 기사 (OPK 마스터)" },
];

/** 어떤 파트너이신가요? — 5유형 카드: 사진 · 영문 · 이름 · 대상 · 받는 것 · 이 유형으로 문의 */
export function EntPaths({ title = "어떤 파트너이신가요?", note = "하시는 일을 고르면, 받을 수 있는 것과 문의 유형이 바로 정해집니다." }: { title?: string; note?: string }) {
  return (
    <section className="sg-sec ep" id="paths">
      <SubSecHead title={title} note={note} link={{ href: "/enterprise/contact", label: "파트너 문의" }} />
      <ul className="ep-list">
        {ENT_PATHS.map((p, i) => (
          <li key={p.key} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <Link href={Q(p.type)}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(p.img)} alt="" loading="lazy" />
                <figcaption className="sg-note">AI 연출 이미지</figcaption>
              </figure>
              <p className="ep-en">{p.en}</p>
              <h3>{p.title}</h3>
              <p className="ep-who">{p.who}</p>
              <ul className="ep-get">
                {p.get.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <span className="ep-go">
                {p.title} 문의 <i aria-hidden="true">→</i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="ep-fine">1세트는 문 1개를 다는 하드웨어 한 벌입니다. 두 가지에 해당하면 주로 하는 일을, 맞는 유형이 없으면 문의서에서 [기타 협업 / 제휴]를 고르십시오.</p>
    </section>
  );
}

const BA = [
  { k: "발주", before: "골조, 유리, 하드웨어, 손잡이를 업체마다 따로 주문", after: "규격표에 있는 골조, 유리, 하드웨어, 손잡이를 OPK 코리아에 한 번에 주문합니다." } /* (가) PH-078 */,
  { k: "구성", before: "현장마다 맞는 레일과 문짝 조합을 직접 찾음", after: "도면과 현장 사진을 받고 약 3일 안에 조합을 제안합니다." } /* (가) PH-067 */,
  { k: "닫힘", before: "끝에서 쾅 부딪히고 반동으로 다시 열림", after: "엇갈림, 연동, 양개 동기 도어는 양방향 댐핑으로 양쪽 끝에서 천천히 멈춥니다." },
  { k: "바닥", before: "바닥 레일과 문턱이 남고 청소가 번거로움", after: "고스트 도어는 천장 레일에 매달려 바닥 레일이 없습니다. 엇갈림, 연동, 양개 동기 도어는 바닥에 작은 하부 가이드만 둡니다." } /* (가) PH-074 */,
  { k: "시공", before: "기사마다 시공 품질이 다름", after: "첫 현장에서 시공을 교육합니다. OPK 마스터 교육과 평가를 거친 기사가 같은 기준으로 시공합니다." },
  { k: "영업", before: "공급사가 내 고객에게 직접 영업할까 걱정", after: "파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 직접 제안하지 않습니다. 권장 소비자가표를 드립니다." } /* (가) PH-024 · PH-025 */,
];
const X = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);
const V = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);

/** OPK를 쓰기 전과 후 — 브랜드 「일반 중문과 비교」와 같은 표 결 */
export function EntCompare() {
  return (
    <section className="sg-sec bp-cmp">
      <SubSecHead title="OPK를 쓰기 전과 후" note="같은 문을 만들어도 시스템이 바뀌면 일하는 방식과 문의 움직임이 달라집니다." />
      <div className="bp-table" role="table" aria-label="OPK 도입 전과 후" data-rv>
        <div className="bp-row bp-th" role="row">
          <span role="columnheader">항목</span>
          <span role="columnheader">도입 전</span>
          <span role="columnheader">OPK 도입 후</span>
        </div>
        {BA.map((r) => (
          <div key={r.k} className="bp-row" role="row">
            <b role="rowheader">{r.k}</b>
            <p role="cell" className="bp-b">
              <i>{X}</i>
              {r.before}
            </p>
            <p role="cell" className="bp-a">
              <i>{V}</i>
              {r.after}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 문의부터 첫 납품까지, 다섯 단계 — 사진(2칸, 붙음) | 단계(2칸) */
export function EntSteps() {
  return (
    <section className="sg-sec es">
      <SubSecHead title={<>문의부터 첫 납품까지,<br />다섯 단계</>} note="단계마다 걸리는 때와 받는 것을 적었습니다." />
      <div className="g4 es-in">
        <figure className="es-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/ent2/ent-meeting.webp" alt="도면과 하드웨어 샘플을 놓고 진행하는 파트너 미팅" loading="lazy" />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
        </figure>
        <div className="es-r">
          <ol className="es-list">
            {entProcess.map((s, i) => (
              <li key={s.title}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <div>
                  <b>{s.title}</b>
                  <p>{s.desc}</p>
                  <dl>
                    <div>
                      <dt>걸리는 때</dt>
                      <dd>{s.when}</dd>
                    </div>
                    <div>
                      <dt>받는 것</dt>
                      <dd>{s.get}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <p className="es-go">
            <Btn href="/enterprise/contact" look="fill">
              파트너 문의
            </Btn>
            <span>작성 약 3분 / 회신 {consultTerms.reply}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
