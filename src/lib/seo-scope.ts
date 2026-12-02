// Which local pages Google should index.
//
// NViQ serves every state and UT (decided 2026-12-01), so all district and RTO pages
// are indexed. To pull a state out of Google again, add its code to NOT_SERVED: its
// pages stay live for visitors but carry "noindex, follow" and leave the sitemaps.
import type { Metadata } from "next";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { getStateCode, isPushState } from "@/data/vltd-india";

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

/**
 * RTO-level VLTD pages (English and Hindi). They are near-identical across districts,
 * so Google only gets them where we push hardest (main + focus + north-belt states).
 * Elsewhere the state and district hubs carry the search; a single-RTO district's RTO
 * page is its district page, so it stays indexed everywhere we serve.
 */
export function isIndexedRtoPage(stateSlug: string, cityRtoCount: number): boolean {
  return isServedState(stateSlug) && (isPushState(stateSlug) || cityRtoCount === 1);
}
