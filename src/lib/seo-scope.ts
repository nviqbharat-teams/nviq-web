// Which local pages Google should index.
//
// NViQ serves every state and UT (decided 2026-12-01), so all district and RTO pages
// are indexed. To pull a state out of Google again, add its code to NOT_SERVED: its
// pages stay live for visitors but carry "noindex, follow" and leave the sitemaps.
import type { Metadata } from "next";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { getStateCode } from "@/data/vltd-india";

const NOT_SERVED: readonly string[] = [];

export const SERVED_STATE_CODES: readonly string[] = ALL_INDIA_STATES.map((s) => s.code.toUpperCase()).filter(
  (code) => !NOT_SERVED.includes(code),
);

export function isServedStateCode(code: string): boolean {
  return SERVED_STATE_CODES.includes(code.toUpperCase());
}

export function isServedState(stateSlug: string): boolean {
  return isServedStateCode(getStateCode(stateSlug));
}

/** `robots` metadata for a local page: indexed when served, otherwise noindex, follow. */
export function localRobots(served: boolean): Metadata["robots"] {
  return served ? { index: true, follow: true } : { index: false, follow: true };
}
