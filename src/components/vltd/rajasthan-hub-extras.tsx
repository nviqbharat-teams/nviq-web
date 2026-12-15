// Extra sections on /vltd/rajasthan: the VLTS portal and our approval, why prices vary,
// rawanna for mining trucks, fitness steps and Order 05/2026. Facts come from
// src/data/vltd-matrix.ts; the approval from src/lib/approvals.ts (owner-confirmed).
import Link from "next/link";
import { Section, SectionHead, Steps, textLink } from "@/components/landing/kit";
import { formatFactDate, getMatrixState } from "@/data/vltd-matrix";
import { stateApproval } from "@/lib/approvals";

export default function RajasthanHubExtras() {
  const rj = getMatrixState("rajasthan")!;
  const fact = (id: string) => rj.facts.find((f) => f.id === id)!;
  const order = fact("rj-order-05");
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
            <SectionHead id="rj-portal-title" title="Which VLTD makers can activate in Rajasthan" />
            <p className="mt-5 leading-relaxed text-slate-700">
              {vlts.text} {src(vlts.sourceUrl)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              About 178 companies are approved by the central ministry {src("https://www.etvbharat.com/hi/state/transporters-strike-in-state-continues-for-third-day-demand-time-for-vltd-implementation-rjs26071403935")}, but the Rajasthan portal showed only 15 registered makers
              on 15 December 2026 {src("https://vlts.rajasthan.gov.in/")}. Before you pay anyone, ask which maker&apos;s device they are fitting and whether that model is on the Rajasthan portal.
            </p>
            {approval && <p className="mt-5 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 font-semibold leading-relaxed text-emerald-950">{approval.en}</p>}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">VLTD price in Rajasthan: your rights</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              The state order says devices must cost about the same here as in other states {src(order.sourceUrl)}. It also gives you these rights:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
              <li>A GST invoice for the device</li>
              <li>An active SIM plan of at least one year, at no more than the telecom company&apos;s own rate</li>
              <li>A refund within 7 days if you were overcharged for the device, fitting or SIM recharge</li>
            </ul>
            <p className="mt-4 leading-relaxed text-slate-700">
              Compare the full price per vehicle, with SIM, fitting and activation.{" "}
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
            <h2 className="font-display text-2xl font-semibold">Already have a device?</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              You can recharge its SIM on the state portal with the vehicle number or IMEI, and follow the vehicle in the portal&apos;s Permit Holder app.
            </p>
            <ul className="mt-5 space-y-2">
              <li>
                <Link href="/guides/vltd-status-check" className={textLink}>
                  Check your VLTD status
                </Link>
              </li>
              <li>
                <Link href="/guides/vltd-renewal" className={textLink}>
                  Recharge or renew a VLTD
                </Link>
              </li>
              <li>
                <Link href="/guides/rajasthan-vltd-rules" className={textLink}>
                  Rajasthan VLTD rules in full
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="grey" labelledBy="rj-steps-title">
        <SectionHead id="rj-steps-title" title="Fitness at a Rajasthan RTO, step by step" />
        <Steps
          steps={[
            { title: "Check your vehicle needs it", text: "See the table above, or use the free AIS 140 checker." },
            { title: "Fit an approved device from the state portal", text: "Device and panic button fitted, wiring covered, IMEI visible." },
            { title: "Tagging and activation", text: "The dealer tags the device on Vahan and the Rajasthan backend activates it." },
            { title: "Fitness at your RTO", text: "Once activation shows on Vahan, book and take the fitness test." },
          ]}
        />
      </Section>
    </>
  );
}
