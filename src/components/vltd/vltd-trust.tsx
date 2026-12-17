// What a buyer checks before calling: the price and the papers behind our claims.
import { Section, SectionHead, textLink } from "@/components/landing/kit";
import { publicPrice } from "@/lib/pricing";
import { proofFor } from "@/lib/proof";
import { stateApproval } from "@/lib/approvals";

const COVERS = ["AIS 140 device with panic button (the quote states how many, by seats)", "Fitting at your place", "SIM and data for 1 year", "Tagging and activation on Vahan"];

export function VltdPriceSection({ place, tone = "grey" }: { place?: string; tone?: "white" | "grey" }) {
  const price = publicPrice();
  return (
    <Section tone={tone} id="price" labelledBy="price-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHead id="price-title" title={`VLTD price${place ? ` in ${place}` : ""}`} />
          {price && (
            <p className="mt-5 font-display text-4xl font-bold">
              {price} <span className="text-lg font-semibold text-slate-600">per vehicle for the first year, GST included</span>
            </p>
          )}
          <p className="mt-4 leading-relaxed text-slate-700">
            {price
              ? "The final figure depends on how many vehicles you fit and where they are."
              : "The price depends on how many vehicles you fit and where they are. Call or WhatsApp us for a written quote."}
          </p>
        </div>
        <div>
          <p className="font-semibold">The price covers</p>
          <ul className="mt-3 border-t border-[#D9DEE6]">
            {COVERS.map((c) => (
              <li key={c} className="border-b border-[#D9DEE6] py-3 text-slate-700">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** Certificates and approvals. Renders nothing when there is no document to show. */
export function VltdProofSection({ stateSlug, tone = "white" }: { stateSlug?: string; tone?: "white" | "grey" }) {
  const docs = proofFor(stateSlug);
  const approval = stateSlug ? stateApproval(stateSlug) : undefined;
  if (!docs.length && !approval) return null;
  return (
    <Section tone={tone} labelledBy="proof-title">
      <SectionHead id="proof-title" title="Check our approvals yourself" />
      <ul className="mt-8 border-t border-[#D9DEE6]">
        {approval && (
          <li className="border-b border-[#D9DEE6] py-4 leading-relaxed text-slate-700">
            {approval.en}{" "}
            <a href={approval.url} target="_blank" rel="noopener noreferrer" className={textLink}>
              Open the portal
            </a>
          </li>
        )}
        {docs.map((d) => (
          <li key={d.href} className="border-b border-[#D9DEE6] py-4">
            <a href={d.href} target="_blank" rel="noopener noreferrer" className={textLink}>
              {d.name}
            </a>
            {d.number && <span className="text-slate-600"> · No. {d.number}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
