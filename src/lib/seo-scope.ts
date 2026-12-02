// Which local pages Google should index.
//
// NViQ serves every state and UT (decided 2026-12-01), so all district and RTO pages
// are indexed. To pull a state out of Google again, add its code to NOT_SERVED: its
// pages stay live for visitors but carry "noindex, follow" and leave the sitemaps.
import type { Metadata } from "next";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { getStateCode, PUSH_STATE_CODES } from "@/data/vltd-india";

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
// The states whose RTO-level VLTD pages Google may index: the focus list (RJ, UP, DL, HR,
// BR, MP, MH, PB, GJ) plus the north belt (CH, UK, HP, JK, LA). One-line toggle: set this
// to null to index RTO pages in every served state again.
const RTO_INDEX_STATE_CODES: readonly string[] | null = [...PUSH_STATE_CODES, "MH"];

export function isIndexedRtoPage(stateSlug: string, cityRtoCount: number): boolean {
  if (!isServedState(stateSlug)) return false;
  return RTO_INDEX_STATE_CODES === null || RTO_INDEX_STATE_CODES.includes(getStateCode(stateSlug)) || cityRtoCount === 1;
}
