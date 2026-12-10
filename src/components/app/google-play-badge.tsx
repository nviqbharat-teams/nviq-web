import { appPlayHref } from "@/lib/app-download";

// "Get it on Google Play" badge, drawn in markup so it stays sharp and loads with no image request.
// Follows the official badge look: black pill, Play logo, two-line label.
export function PlayLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#00D7FE" d="M48 20c-9 6-14 17-14 31v410c0 14 5 25 14 31l238-236z" />
      <path fill="#FFCE00" d="m366 336-80-80 80-80 96 55c27 16 27 34 0 50z" />
      <path fill="#FF3A44" d="M366 336 286 256 48 492c9 7 23 6 38-3z" />
      <path fill="#00F076" d="M86 23c-15-9-29-10-38-3l238 236 80-80z" />
    </svg>
  );
}

export default function GooglePlayBadge({
  placement,
  hindi = false,
  size = "md",
  onDark = false,
  className = "",
}: {
  /** Where on the site the badge sits; becomes utm_medium in Play Console. */
  placement: string;
  hindi?: boolean;
  size?: "sm" | "md" | "lg";
  /** On a dark background the border is lighter so the badge edge stays visible. */
  onDark?: boolean;
  className?: string;
}) {
  const s = {
    sm: { box: "h-11 px-3 gap-2 rounded-lg", logo: "h-6 w-6", top: "text-[9px]", main: "text-base" },
    md: { box: "h-14 px-4 gap-3 rounded-xl", logo: "h-8 w-8", top: "text-[10px]", main: "text-xl" },
    lg: { box: "h-16 px-5 gap-3 rounded-xl", logo: "h-9 w-9", top: "text-[11px]", main: "text-2xl" },
  }[size];

  return (
    <a
      href={appPlayHref(placement, hindi ? "hi" : "en")}
      target="_blank"
      rel="noopener noreferrer"
      data-track={`app_${placement}`}
      aria-label={hindi ? "NViQ VLTD ऐप Google Play से डाउनलोड करें" : "Get the NViQ VLTD app on Google Play"}
      className={`group inline-flex shrink-0 items-center bg-black text-white transition-transform hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
        onDark ? "border border-white/40" : "border border-[#A6A6A6]"
      } ${s.box} ${className}`}
    >
      <PlayLogo className={s.logo} />
      <span className="flex flex-col items-start leading-none">
        <span className={`${s.top} font-medium uppercase tracking-wide text-white/90`}>
          {hindi ? "डाउनलोड करें" : "Get it on"}
        </span>
        <span className={`${s.main} mt-0.5 font-semibold tracking-tight`}>Google Play</span>
      </span>
    </a>
  );
}
