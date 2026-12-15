import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { findRtoByCodeParam, findRtoByPlaceParam, findStateBySlug, rtoCodeHref, rtosInState } from "@/lib/rto-code";
import { StateRtoCodes, stateRtoMetadata } from "./state-page";

type Props = { params: Promise<{ code: string }> };

export const dynamicParams = true;
export const revalidate = 604800;

export function generateStaticParams() {
  return ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) => ({ code: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const state = findStateBySlug(code);
  return state ? stateRtoMetadata(state) : { title: "RTO code not found" };
}

/**
 * /rto-code/<state> is the only page. Every /rto-code/<code> (tn-06, TN06, ...) and
 * /rto-code/<town> URL redirects permanently to its row on the state page.
 */
export default async function RtoCodePage({ params }: Props) {
  const { code } = await params;
  const state = findStateBySlug(code);
  if (state) {
    if (!rtosInState(state.slug).length) notFound();
    return <StateRtoCodes state={state} />;
  }
  const rto = findRtoByCodeParam(code) ?? findRtoByPlaceParam(code);
  if (!rto) notFound();
  permanentRedirect(rtoCodeHref(rto));
}
