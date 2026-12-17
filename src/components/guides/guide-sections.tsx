import Image from "next/image";
import { SectionHead, Steps } from "@/components/landing/kit";
import type { GuideSection } from "@/data/guides";

/** The long part of the RTO service pages. Guides have their own layout in guide-article.tsx. */
export function GuideSections({ sections }: { sections: GuideSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h2} className="mt-14">
          <SectionHead title={s.h2} />
          {s.paras?.map((p) => (
            <p key={p} className="mt-4 text-lg leading-relaxed text-slate-700">
              {p}
            </p>
          ))}
          {s.list && (
            <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-700">
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
          {s.table && (
            <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={s.h2}>
              <table className={`w-full border-collapse text-left text-base leading-relaxed text-slate-700 ${s.table.head.length > 2 ? "min-w-[32rem]" : ""}`}>
                <thead>
                  <tr className="border-b-2 border-slate-900 text-slate-900">
                    {s.table.head.map((h, i) => (h ? <th key={i} scope="col" className="py-3 pr-5 align-bottom font-semibold">{h}</th> : <td key={i} />))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-[#D9DEE6] align-top">
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-3 pr-5 font-semibold text-slate-900">{c}</th>
                        ) : (
                          <td key={i} className="py-3 pr-5">{c}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.steps && (
            <div className="mt-6">
              <Steps steps={s.steps} />
            </div>
          )}
          {s.images?.map((img) => (
            <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} className="mt-6 h-auto w-full border border-[#D9DEE6]" />
          ))}
        </section>
      ))}
    </>
  );
}
