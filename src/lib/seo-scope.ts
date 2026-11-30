// Which local pages Google should index.
//
// District and RTO pages are indexed only in states where a technician can actually
// fit the device. Pages elsewhere stay live for visitors but carry "noindex, follow",
// so Google spends its crawl on the pages we can deliver on. Add a state here once
// there is a technician there and local content for its pages.
import type { Metadata } from "next";
import { getStateCode } from "@/data/vltd-india";

export const SERVED_STATE_CODES = ["RJ", "GJ", "MP", "HR", "UP", "DL", "PB", "BR"] as const;

export function isServedStateCode(code: string): boolean {
  return (SERVED_STATE_CODES as readonly string[]).includes(code.toUpperCase());
}

export function isServedState(stateSlug: string): boolean {
  return isServedStateCode(getStateCode(stateSlug));
}

/** `robots` metadata for a local page: indexed when served, otherwise noindex, follow. */
export function localRobots(served: boolean): Metadata["robots"] {
  return served ? { index: true, follow: true } : { index: false, follow: true };
}
