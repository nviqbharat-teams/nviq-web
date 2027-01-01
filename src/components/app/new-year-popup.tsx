"use client";

// New Year 2027 reward popup: "top-down highway".
// A truck crosses from 2026 into 2027 on a curved road; one action: install the NViQ app.
//
// Behaviour
//  - Home page only (/ and /hi). Not in the app webview.
//  - Opens after 4 s or 30% scroll, whichever comes first; waits while the visitor is typing.
//  - Once per day per visitor (localStorage). After closing, a small pill stays bottom left.
//  - Android goes to Google Play, desktop gets a QR code, iPhone is told the app is Android only.
//  - Switches itself off after 15 Jan 2027 (IST).
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import { usePathname } from "next/navigation";
import { useIsApp } from "@/context/is-app-context";
import { appPlayHref } from "@/lib/app-download";
import { trackEvent } from "@/lib/track";

// ---- Offer details: fill these in. They are printed under the button exactly as written. ----
const REWARD_TEXT = ""; // e.g. the exact reward; left empty until the offer is confirmed
const CONDITIONS_TEXT = ""; // e.g. "Sign in with your registered number"
// -------------------------------------------------------------------------------------------

const STORAGE_KEY = "nviq_ny27_popup_v2";
const OPEN_AFTER_MS = 4000;
const SCROLL_TRIGGER = 0.3;
const DAY_MS = 24 * 60 * 60 * 1000;
const END_AT = new Date("2027-01-15T23:59:59+05:30").getTime();
const TRUCK_SRC = "/ny/truck-top.png";
const TRUCK_W = 300; // natural size of the PNG
const TRUCK_H = 840;

const COPY = {
  en: {
    l1: "A new year.",
    l2: "Keep every truck in sight.",
    l3: "Your free New Year reward is waiting.",
    cta: "Claim my reward →",
    free: "Free Android app",
    close: "Maybe later",
    pill: "🎁 New Year reward",
    pillLabel: "Open the New Year reward",
    road: "Claim my reward",
    hint: "Swipe to drive the truck",
    qrTitle: "Scan with your Android phone",
    qrSub: "Point the camera at the code to open the free NViQ app on Google Play.",
    iosTitle: "The NViQ app is Android only",
    iosSub: "Open this page on an Android phone to claim your reward, or ask your driver or manager to.",
    back: "Back",
  },
  hi: {
    l1: "नया साल।",
    l2: "हर ट्रक नज़र में रखें।",
    l3: "आपका मुफ़्त नव वर्ष रिवॉर्ड इंतज़ार कर रहा है।",
    cta: "रिवॉर्ड क्लेम करें →",
    free: "मुफ़्त Android ऐप",
    close: "बाद में",
    pill: "🎁 नव वर्ष रिवॉर्ड",
    pillLabel: "नव वर्ष रिवॉर्ड खोलें",
    road: "रिवॉर्ड क्लेम करें",
    hint: "ट्रक चलाने के लिए स्वाइप करें",
    qrTitle: "अपने Android फ़ोन से स्कैन करें",
    qrSub: "कैमरा कोड पर रखें और Google Play पर मुफ़्त NViQ ऐप खोलें।",
    iosTitle: "NViQ ऐप सिर्फ़ Android पर है",
    iosSub: "रिवॉर्ड के लिए यह पेज किसी Android फ़ोन पर खोलें।",
    back: "वापस",
  },
};

type Platform = "android" | "ios" | "desktop";
type Stage = "idle" | "open" | "pill";
type View = "main" | "qr" | "ios";

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  // iPadOS reports itself as a Mac with a touch screen.
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return "ios";
  return "desktop";
}

function lastShown(): number {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function markShown() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // storage blocked: the popup still opens at most once per page load
  }
}

function isTyping(): boolean {
  const el = document.activeElement as HTMLElement | null;
  if (!el || el === document.body) return false;
  if (el.closest('[role="dialog"][data-ny-dialog]')) return false;
  return el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable=""], [contenteditable="true"]');
}

// ------------------------------------------------------------------ road geometry
type V = { x: number; y: number };
type Frame = { x: number; y: number; tx: number; ty: number };

interface RoadCfg {
  id: string;
  w: number;
  h: number;
  p: [V, V, V, V]; // centre line, cubic bezier
  hw0: number; // half road width at the start (near the viewer)
  hw1: number; // ... at the far end (perspective)
  digitH: number; // numeral height as a share of the half width
  numStart: number; // where 2026 starts, share of the road length
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function buildRoad(c: RoadCfg) {
  const N = 320;
  const pts: V[] = [];
  const cum: number[] = [0];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const u = 1 - t;
    const x = u * u * u * c.p[0].x + 3 * u * u * t * c.p[1].x + 3 * u * t * t * c.p[2].x + t * t * t * c.p[3].x;
    const y = u * u * u * c.p[0].y + 3 * u * u * t * c.p[1].y + 3 * u * t * t * c.p[2].y + t * t * t * c.p[3].y;
    pts.push({ x, y });
    if (i) cum.push(cum[i - 1] + Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y));
  }
  const L = cum[N];
  const hw = (s: number) => c.hw0 + (c.hw1 - c.hw0) * (Math.min(Math.max(s, 0), L) / L);
  const at = (s: number): Frame => {
    s = Math.min(Math.max(s, 0), L);
    let i = 1;
    while (i < N && cum[i] < s) i++;
    const a = pts[i - 1];
    const b = pts[i];
    const f = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, tx: (b.x - a.x) / d, ty: (b.y - a.y) / d };
  };
  // Left of travel on a y-down screen.
  const off = (f: Frame, k: number): V => ({ x: f.x + f.ty * k, y: f.y - f.tx * k });

  // Asphalt
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= N; i++) {
    const f = at(cum[i]);
    const a = off(f, hw(cum[i]));
    const b = off(f, -hw(cum[i]));
    left.push(`${r1(a.x)} ${r1(a.y)}`);
    right.push(`${r1(b.x)} ${r1(b.y)}`);
  }
  const asphalt = `M${left.join("L")}L${right.reverse().join("L")}Z`;

  // Edge lines
  const edge = (k: number) => {
    const out: string[] = [];
    for (let i = 0; i <= N; i += 2) {
      const f = at(cum[i]);
      const p = off(f, k * hw(cum[i]));
      out.push(`${r1(p.x)} ${r1(p.y)}`);
    }
    return `M${out.join("L")}`;
  };
  const edges = `${edge(0.9)} ${edge(-0.9)}`;

  // Centre dashes, tapered with the road
  let dashes = "";
  for (let s = hw(0) * 0.4; s < L; ) {
    const h = hw(s);
    const len = 0.55 * h;
    const a = at(s);
    const b = at(s + len);
    const wa = 0.035 * hw(s);
    const wb = 0.035 * hw(s + len);
    const q = [off(a, wa), off(b, wb), off(b, -wb), off(a, -wa)];
    dashes += `M${q.map((p) => `${r1(p.x)} ${r1(p.y)}`).join("L")}Z`;
    s += len + 0.5 * h;
  }

  // Numerals, one digit at a time so they follow the curve and shrink with distance
  const digitH = (s: number) => c.digitH * hw(s);
  const place = (text: string, from: number) => {
    let cur = from;
    const out: { ch: string; m: string }[] = [];
    for (const ch of text) {
      const adv = 0.88 * digitH(cur);
      const mid = cur + adv / 2;
      const f = at(mid);
      const k = digitH(mid) / 72;
      out.push({ ch, m: `matrix(${r1(f.tx * k * 1000) / 1000},${r1(f.ty * k * 1000) / 1000},${r1(-f.ty * k * 1000) / 1000},${r1(f.tx * k * 1000) / 1000},${r1(f.x)},${r1(f.y)})` });
      cur += adv;
    }
    return { out, end: cur };
  };

  const s0 = c.numStart * L;
  const y26 = place("2026", s0);
  const truckLen = (s: number) => (TRUCK_H / TRUCK_W) * 0.56 * hw(s);
  const Lt = truckLen(y26.end + 100);
  const sDiv = y26.end + 0.55 * Lt;
  const y27 = place("2027", sDiv + 0.5 * Lt);

  // Divider line across the road
  const fd = at(sDiv);
  const hd = hw(sDiv);
  const d1 = off(fd, hd * 0.97);
  const d2 = off(fd, -hd * 0.97);
  const th = 0.05 * hd;
  const nx = fd.tx * th;
  const ny = fd.ty * th;
  const divider = `M${r1(d1.x - nx)} ${r1(d1.y - ny)}L${r1(d1.x + nx)} ${r1(d1.y + ny)}L${r1(d2.x + nx)} ${r1(d2.y + ny)}L${r1(d2.x - nx)} ${r1(d2.y - ny)}Z`;

  // Truck: drives in the left lane, ends with its nose just across the divider.
  const sEnd = sDiv - 0.3 * Lt;
  const sStart = Math.max(0.02 * L, s0 - Lt * 0.9);
  const tf = (s: number, dx = 0, dy = 0) => {
    const f = at(s);
    const p = off(f, 0.5 * hw(s));
    const sc = (0.56 * hw(s)) / TRUCK_W;
    const rot = (Math.atan2(f.ty, f.tx) * 180) / Math.PI + 90;
    return `translate(${r1(p.x + dx)}px,${r1(p.y + dy)}px) rotate(${r1(rot)}deg) scale(${Math.round(sc * 10000) / 10000})`;
  };
  const K = 16;
  let kf = "";
  for (let i = 0; i <= K; i++) {
    const u = i / K;
    const s = sStart + (sEnd - sStart) * (1 - (1 - u) * (1 - u)); // ease-out
    kf += `${r1(u * 100)}%{transform:${tf(s)}}`;
  }
  let kfShadow = "";
  for (let i = 0; i <= K; i++) {
    const u = i / K;
    const s = sStart + (sEnd - sStart) * (1 - (1 - u) * (1 - u));
    const wt = 0.56 * hw(s);
    kfShadow += `${r1(u * 100)}%{transform:${tf(s, wt * 0.35, wt * 0.6)}}`;
  }
  const wEnd = 0.56 * hw(sEnd);
  const sMax = Math.max(sEnd, y27.end - 0.6 * Lt);
  const nearest = (x: number, y: number) => {
    let best = 0;
    let bd = Infinity;
    for (let i = 0; i <= N; i++) {
      const d = (pts[i].x - x) ** 2 + (pts[i].y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return cum[best];
  };
  const drive = {
    min: sStart,
    max: sMax,
    end: sEnd,
    nearest,
    truck: (s: number) => tf(s),
    shadow: (s: number) => tf(s, 0.56 * hw(s) * 0.35, 0.56 * hw(s) * 0.6),
  };

  return {
    asphalt,
    edges,
    dashes,
    y26: y26.out,
    y27: y27.out,
    divider,
    kf: `@keyframes ny-drive-${c.id}{${kf}}@keyframes ny-shadow-${c.id}{${kfShadow}}`,
    drive,
    truckEnd: tf(sEnd),
    shadowEnd: tf(sEnd, wEnd * 0.35, wEnd * 0.6),
  };
}

const DESKTOP: RoadCfg = {
  id: "d",
  w: 880,
  h: 600,
  p: [
    { x: -140, y: 590 },
    { x: 200, y: 590 },
    { x: 480, y: 420 },
    { x: 1040, y: 110 },
  ],
  hw0: 118,
  hw1: 58,
  digitH: 0.8,
  numStart: 0.17,
};

const MOBILE: RoadCfg = {
  id: "m",
  w: 390,
  h: 300,
  p: [
    { x: -60, y: 285 },
    { x: 100, y: 280 },
    { x: 230, y: 220 },
    { x: 470, y: 80 },
  ],
  hw0: 66,
  hw1: 32,
  digitH: 0.68,
  numStart: 0.2,
};

const ROADS = { d: buildRoad(DESKTOP), m: buildRoad(MOBILE) };

function Road({ cfg, road, label, draggedRef, onMoved }: { cfg: RoadCfg; road: (typeof ROADS)["d"]; label: string; draggedRef: { current: boolean }; onMoved: () => void }) {
  const id = cfg.id;
  const svgRef = useRef<SVGSVGElement>(null);
  const truckRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGGElement>(null);
  const cur = useRef(road.drive.end);
  const grab = useRef<{ s: number; at: number; x: number; y: number } | null>(null);

  const setS = (s: number) => {
    const d = road.drive;
    cur.current = Math.min(Math.max(s, d.min), d.max);
    for (const el of [truckRef.current, shadowRef.current]) if (el) el.style.animation = "none";
    if (truckRef.current) truckRef.current.style.transform = d.truck(cur.current);
    if (shadowRef.current) shadowRef.current.style.transform = d.shadow(cur.current);
  };
  const toView = (e: { clientX: number; clientY: number }) => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(m.inverse());
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    const p = toView(e);
    if (!p) return;
    draggedRef.current = false;
    grab.current = { s: cur.current, at: road.drive.nearest(p.x, p.y), x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const g = grab.current;
    const p = toView(e);
    if (!g || !p) return;
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 8) {
      if (!draggedRef.current) onMoved();
      draggedRef.current = true;
    }
    if (draggedRef.current) setS(g.s + (road.drive.nearest(p.x, p.y) - g.at));
  };
  const onUp = () => {
    grab.current = null;
  };
  const onWheel = (e: WheelEvent<SVGSVGElement>) => {
    onMoved();
    setS(cur.current + e.deltaY * 0.6);
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${cfg.w} ${cfg.h}`}
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      style={{ touchAction: "none" }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onWheel={onWheel}
      role="img"
      aria-label={label}
    >
      <defs>
        <filter id={`ny-blur-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`ny-glow-${id}`} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id={`ny-road-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#10192F" />
          <stop offset="1" stopColor="#1B2A4D" />
        </linearGradient>
      </defs>
      <path d={road.asphalt} fill={`url(#ny-road-${id})`} />
      <path d={road.edges} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth={id === "d" ? 3 : 2} />
      <path d={road.dashes} fill="#fff" fillOpacity=".92" />

      {/* Numerals painted on the asphalt */}
      <g fontFamily="Arial Black, Helvetica Neue, Arial, sans-serif" fontWeight="900" fontSize="100" textAnchor="middle">
        {road.y26.map((d, i) => (
          <text key={`a${i}`} transform={d.m} y="36" fill="#F3F0E6" fillOpacity=".96">
            {d.ch}
          </text>
        ))}
        {road.y27.map((d, i) => (
          <text key={`g${i}`} className="ny-glow" transform={d.m} y="36" fill="#FFC400" filter={`url(#ny-glow-${id})`}>
            {d.ch}
          </text>
        ))}
        {road.y27.map((d, i) => (
          <text key={`b${i}`} transform={d.m} y="36" fill="#FFC400">
            {d.ch}
          </text>
        ))}
      </g>
      <path d={road.divider} fill="#fff" />

      {/* Truck and its long shadow */}
      <g ref={shadowRef} className={`ny-shadow ny-shadow-${id}`} style={{ transform: road.shadowEnd }} aria-hidden="true">
        <rect x={-TRUCK_W / 2} y={-TRUCK_H / 2} width={TRUCK_W} height={TRUCK_H} rx="40" fill="#050B1F" fillOpacity=".38" filter={`url(#ny-blur-${id})`} />
      </g>
      <g ref={truckRef} className={`ny-truck ny-truck-${id}`} style={{ transform: road.truckEnd }}>
        <image href={TRUCK_SRC} x={-TRUCK_W / 2} y={-TRUCK_H / 2} width={TRUCK_W} height={TRUCK_H} />
      </g>
    </svg>
  );
}

// ------------------------------------------------------------------ component
export default function NewYearPopup() {
  const pathname = usePathname() || "/";
  const isApp = useIsApp();
  const hindi = pathname === "/hi";
  const isHome = pathname === "/" || pathname === "/hi";
  const t = hindi ? COPY.hi : COPY.en;

  const [stage, setStage] = useState<Stage>("idle");
  const [view, setView] = useState<View>("main");
  const [qr, setQr] = useState("");
  const [platform, setPlatform] = useState<Platform>("desktop");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const firedRef = useRef(false);
  const draggedRef = useRef(false);
  const [moved, setMoved] = useState(false);

  // The end date is checked in the effect below: stage stays "idle" (renders nothing) after 15 Jan 2027.
  const enabled = isHome && !isApp;
  const playUrl = appPlayHref("newyear_2027_popup", hindi ? "hi" : "en");

  const openDialog = useCallback((auto: boolean) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setPlatform(detectPlatform());
    setView("main");
    setStage("open");
    if (auto) markShown();
    trackEvent("popup_view", { trigger: auto ? "auto" : "pill" });
  }, []);

  // Auto-open: 4 s or 30% scroll, whichever first; never while typing; once a day.
  useEffect(() => {
    if (!enabled || Date.now() > END_AT) return;
    if (lastShown() && Date.now() - lastShown() < DAY_MS) {
      const t0 = window.setTimeout(() => setStage((s) => (s === "idle" ? "pill" : s)), 0);
      return () => window.clearTimeout(t0);
    }
    let retry: number | undefined;
    const attempt = () => {
      if (firedRef.current) return;
      if (isTyping()) {
        window.clearTimeout(retry);
        retry = window.setTimeout(attempt, 1000);
        return;
      }
      firedRef.current = true;
      cleanup();
      openDialog(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_TRIGGER) attempt();
    };
    const timer = window.setTimeout(attempt, OPEN_AFTER_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.clearTimeout(retry);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [enabled, openDialog]);

  const close = useCallback((how: string) => {
    setStage("pill");
    trackEvent("popup_close", { method: how });
    window.setTimeout(() => lastFocus.current?.focus?.(), 0);
  }, []);

  // While open: Esc closes, Tab stays inside, page behind does not scroll.
  useEffect(() => {
    if (stage !== "open") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close("esc");
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [stage, close]);

  useEffect(() => {
    if (view !== "main") backRef.current?.focus();
  }, [view]);

  const claim = (e: MouseEvent) => {
    if (draggedRef.current) {
      // the visitor was driving the truck, not tapping
      e.preventDefault();
      draggedRef.current = false;
      return;
    }
    trackEvent("reward_click", { platform });
    if (platform === "android") {
      window.setTimeout(() => setStage("pill"), 200);
      return; // the link opens Google Play
    }
    e.preventDefault();
    if (platform === "ios") {
      setView("ios");
      return;
    }
    setView("qr");
    trackEvent("qr_shown");
    if (!qr) {
      import("qrcode")
        .then((m) => m.toDataURL(appPlayHref("newyear_2027_qr", hindi ? "hi" : "en"), { width: 360, margin: 1, color: { dark: "#0A1633", light: "#FFFFFF" } }))
        .then(setQr)
        .catch(() => setQr(""));
    }
  };

  if (!enabled || stage === "idle") return null;

  const note = [REWARD_TEXT, t.free, CONDITIONS_TEXT].filter(Boolean).join(" · ");
  const href = platform === "android" ? playUrl : "#reward";
  const linkProps = platform === "android" ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (stage === "pill") {
    return (
      <button
        type="button"
        data-app-hide="true"
        onClick={() => openDialog(false)}
        aria-label={t.pillLabel}
        className="ny-pill fixed bottom-[84px] left-3 z-[60] inline-flex h-11 items-center rounded-full bg-[#1E5BFF] px-4 text-[14px] font-semibold text-white shadow-[0_8px_24px_-6px_rgba(10,42,143,0.6)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2A8F] xl:bottom-5 xl:left-5"
      >
        <style>{`.ny-pill{animation:ny-pop .3s ease-out both}@keyframes ny-pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.ny-pill{animation:none}}`}</style>
        {t.pill}
      </button>
    );
  }

  return (
    <div
      data-app-hide="true"
      className="ny-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-[#050B1F]/60 min-[640px]:items-center min-[640px]:p-4"
    >
      <style>{`
        @keyframes ny-fade{from{opacity:0}to{opacity:1}}
        @keyframes ny-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
        @keyframes ny-glow{0%{opacity:0}40%{opacity:1}100%{opacity:0}}
        @keyframes ny-shine{0%,78%{transform:translateX(-140%) skewX(-20deg)}100%{transform:translateX(240%) skewX(-20deg)}}
        ${ROADS.d.kf}${ROADS.m.kf}
        .ny-backdrop{animation:ny-fade .4s ease-out both}
        .ny-card{animation:ny-rise .4s cubic-bezier(.2,.8,.2,1) both}
        .ny-truck,.ny-shadow{transform-box:view-box;transform-origin:0 0}
        .ny-glow{opacity:0}
        .ny-truck-d{animation:ny-drive-d 1.6s linear .45s backwards}
        .ny-shadow-d{animation:ny-shadow-d 1.6s linear .45s backwards}
        .ny-truck-m{animation:ny-drive-m 1.6s linear .45s backwards}
        .ny-shadow-m{animation:ny-shadow-m 1.6s linear .45s backwards}
        .ny-glow{animation:ny-glow 1.3s ease-in-out 2.05s backwards}
        .ny-cta{transition:transform .15s ease-out,box-shadow .15s ease-out}
        .ny-cta:hover{transform:translateY(-2px);box-shadow:0 10px 22px -8px rgba(255,196,0,.6)}
        .ny-cta::after{content:"";position:absolute;inset:0 auto 0 0;width:38%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);animation:ny-shine 4s ease-in-out 2.6s infinite;pointer-events:none}
        @media (prefers-reduced-motion:reduce){
          .ny-backdrop,.ny-card,.ny-truck,.ny-shadow,.ny-glow,.ny-cta::after{animation:none!important}
          .ny-cta,.ny-pill{transition:none}
          .ny-cta::after{display:none}
        }
      `}</style>

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ny-title"
        data-ny-dialog="true"
        className="ny-card relative flex max-h-[92dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-3xl text-white shadow-[0_40px_120px_-20px_rgba(5,11,31,0.65)] min-[640px]:rounded-3xl min-[920px]:block min-[920px]:h-[600px] min-[920px]:max-h-[calc(100dvh-32px)] min-[920px]:max-w-[880px]"
        style={{ background: "linear-gradient(180deg,#1E5BFF 0%,#0A2A8F 100%)" }}
      >
        {/* Desktop: the road fills the card */}
        <a
          href={href}
          {...linkProps}
          onClick={claim}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 hidden cursor-pointer min-[920px]:block"
        >
          <Road cfg={DESKTOP} road={ROADS.d} label={t.road} draggedRef={draggedRef} onMoved={() => setMoved(true)} />
        </a>

        <button
          ref={closeRef}
          type="button"
          onClick={() => close("maybe_later")}
          className="absolute right-4 top-4 z-30 inline-flex h-11 items-center rounded-full px-3 text-[15px] font-medium text-white underline underline-offset-4 decoration-white/60 transition hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[920px]:right-6 min-[920px]:top-6"
        >
          {t.close}
        </button>

        <div className="pointer-events-none relative z-10 px-6 pb-2 pt-6 min-[920px]:absolute min-[920px]:left-10 min-[920px]:top-8 min-[920px]:w-[470px] min-[920px]:p-0">
          <p className="pointer-events-auto text-[22px] leading-none tracking-tight">
            <span className="font-extrabold">NViQ</span>
          </p>

          <h2 id="ny-title" className="mt-6 min-[920px]:mt-9">
            <span className={`block text-[34px] leading-[1.1] text-white ${hindi ? "font-medium" : "italic"}`} style={hindi ? undefined : { fontFamily: 'Georgia,"Times New Roman",serif' }}>
              {t.l1}
            </span>
            <span className="mt-1 block text-[30px] font-bold leading-[1.15] text-white">{t.l2}</span>
          </h2>
          <p className="mt-3 max-w-[420px] text-[16px] leading-snug text-white/85">{t.l3}</p>

          <div className="pointer-events-auto mt-6 min-[920px]:mt-8">
            <a
              href={href}
              {...linkProps}
              onClick={claim}
              data-track="newyear_popup_cta"
              className="ny-cta relative flex h-14 w-full items-center justify-center overflow-hidden rounded-full bg-[#FFC400] text-[17px] font-bold text-[#0A1633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[920px]:w-80"
            >
              {t.cta}
            </a>
            <p className="mt-3 text-center text-[13px] leading-snug text-white min-[920px]:text-left">{note}</p>
          </div>
        </div>

        {/* Mobile: the road sits under the text */}
        <a
          href={href}
          {...linkProps}
          onClick={claim}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block min-h-[190px] flex-1 shrink cursor-pointer min-[920px]:hidden"
          style={{ maxHeight: 330 }}
        >
          <Road cfg={MOBILE} road={ROADS.m} label={t.road} draggedRef={draggedRef} onMoved={() => setMoved(true)} />
        </a>

        {!moved ? (
          <p aria-hidden="true" className="pointer-events-none absolute bottom-4 right-6 z-10 rounded-full bg-[#0A1633]/55 px-3 py-1 text-[12px] font-medium text-white">
            ↔ {t.hint}
          </p>
        ) : null}

        {view !== "main" ? (
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center"
            style={{ background: "linear-gradient(180deg,#1E5BFF 0%,#0A2A8F 100%)" }}
          >
            <h3 className="text-[26px] font-bold leading-tight">{view === "qr" ? t.qrTitle : t.iosTitle}</h3>
            {view === "qr" ? (
              <div className="mt-6 flex h-[196px] w-[196px] items-center justify-center rounded-2xl bg-white p-3">
                {qr ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={qr} alt="" width={172} height={172} className="h-[172px] w-[172px]" />
                ) : null}
              </div>
            ) : null}
            <p className="mt-4 max-w-[380px] text-[16px] leading-snug text-white/90">{view === "qr" ? t.qrSub : t.iosSub}</p>
            <button
              ref={backRef}
              type="button"
              onClick={() => setView("main")}
              className="mt-6 inline-flex h-11 items-center rounded-full border border-white/70 px-6 text-[15px] font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.back}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
