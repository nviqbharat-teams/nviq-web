// Extra sections on /vltd/rajasthan: the VLTS portal and our approval, why prices vary,
// rawanna for mining trucks, fitness steps and the July 2026 strike. Facts come from
// src/data/vltd-matrix.ts; the approval from src/lib/approvals.ts (owner-confirmed).
import Link from "next/link";
import { Section, SectionHead, Steps, textLink } from "@/components/landing/kit";
import { formatFactDate, getMatrixState } from "@/data/vltd-matrix";
import { stateApproval } from "@/lib/approvals";

export default function RajasthanHubExtras() {
  const rj = getMatrixState("rajasthan")!;
  const fact = (id: string) => rj.facts.find((f) => f.id === id)!;
  const strike = fact("rj-strike");
  const np = fact("rj-np-blocked");
  const rawanna = fact("rj-rawanna");
  const vlts = fact("rj-vlts");
  const approval = stateApproval("rajasthan");
  const src = (url: string) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#1D5BD8] underline-offset-2 hover:underline">
      (source)
    </a>
  );

  return (
    <>
      <Section tone="grey" labelledBy="rj-portal-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead id="rj-portal-title" title="The VLTS portal and the enlisted-vendor check" />
            <p className="mt-5 leading-relaxed text-slate-700">
              {vlts.text} {src(vlts.sourceUrl)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              Before you pay anyone, ask which enlisted maker&apos;s device they are fitting. A device that is AIS-140 approved but not enlisted in Rajasthan
              will not activate, and fitness stays blocked.
            </p>
            {approval && <p className="mt-5 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 font-semibold leading-relaxed text-emerald-950">{approval.en}</p>}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Why VLTD prices vary in Rajasthan</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              During the July 2026 strike, transporters said devices cost far more in Rajasthan than in other states, and blamed too few authorised vendors{" "}
              {src(np.sourceUrl)}. Quotes also differ in what they include: the device, panic buttons, SIM and backend subscription, fitting, and activation on Vahan
              and the state backend.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              Compare the all-inclusive price per vehicle.{" "}
              <Link href="/guides/vltd-price" className={textLink}>
                What a VLTD quote should cover
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="rj-mining-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead id="rj-mining-title" title="Mining trucks: rawanna needs a tracker" />
            <p className="mt-5 leading-relaxed text-slate-700">
              {rawanna.text} ({formatFactDate(rawanna.date)}) {src(rawanna.sourceUrl)}
            </p>
            <p className="mt-4">
              <Link href="/guides/mining-vltd-rawanna" className={textLink}>
                Mining vehicle VLTD and e-Rawanna, step by step
              </Link>
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">The July 2026 strike, and where things stand</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              {strike.text} It began on {formatFactDate(strike.date)} {src(strike.sourceUrl)}. {np.text} {src(np.sourceUrl)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              We have not found a public report of how the strike ended. Permits and fitness for these vehicles still need a working VLTD, so book fitment early
              rather than in the last week.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="grey" labelledBy="rj-steps-title">
        <SectionHead id="rj-steps-title" title="Fitness at a Rajasthan RTO, step by step" sub="Usually done in a day when the device is in stock and the maker is enlisted." />
        <Steps
          steps={[
            { title: "Check your vehicle needs it", text: "See the table above, or use the free AIS 140 checker." },
            { title: "Fit an enlisted, approved device", text: "Device and panic buttons fitted, wiring covered, IMEI visible." },
            { title: "Tagging and activation", text: "The dealer tags the device on Vahan and the Rajasthan backend activates it." },
            { title: "Fitness at your RTO", text: "Once activation shows on Vahan, book and take the fitness test." },
          ]}
        />
      </Section>
    </>
  );
}
