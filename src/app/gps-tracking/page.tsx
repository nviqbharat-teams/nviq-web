import { permanentRedirect } from "next/navigation";

// Merged into the VLTD hub on 2026-12-10: GPS tracking comes with every AIS 140 VLTD.
export default function GpsTrackingHub() {
  permanentRedirect("/vltd");
}
