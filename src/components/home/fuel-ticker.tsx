"use client";

// Running bar of petrol and diesel prices, one city after another. It is a real horizontal
// scroll container that creeps left on its own, so a visitor can also take over: drag with
// the mouse, swipe with a thumb, use the trackpad / shift+wheel or the arrow keys. Auto-run
// stops while hovering, focused, touching, dragging or paused with the button, and resumes
// a moment after. It keeps running with "reduce motion" on because the owner asked for a
// running bar; the Pause button is the control for anyone who needs it still.
// The list is rendered twice only to wrap around without a gap; the copy is aria-hidden.
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { FuelRow } from "@/lib/fuel-prices";

const SPEED = 45; // pixels per second
const RESUME_MS = 1500; // wait after a touch or drag ends

function Arrow({ v }: { v?: number }) {
  if (!v) return null;
  return <span className={v > 0 ? "text-rose-400" : "text-emerald-400"}>{v > 0 ? "▲" : "▼"}</span>;
}

function Items({ rows, hidden }: { rows: FuelRow[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0" aria-hidden={hidden || undefined}>
      {rows.map((r) => (
        <li key={`${r.state}|${r.city}`} className="flex shrink-0 items-center gap-3 border-r border-white/15 px-5 py-3 text-[15px] whitespace-nowrap">
          <span className="font-semibold">
            {r.city}
            {r.state ? <span className="ml-1.5 text-xs font-normal text-slate-400">{r.state}</span> : null}
          </span>
          <span className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FFC83D]">Petrol</span> ₹{r.petrol.toFixed(2)} <Arrow v={r.petrolChange} />
          </span>
          <span className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">Diesel</span> ₹{r.diesel.toFixed(2)} <Arrow v={r.dieselChange} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function FuelTicker({ rows }: { rows: FuelRow[] }) {
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const hold = useRef({ hover: false, focus: false, touch: false, drag: false, until: 0 });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const half = () => (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
    let pos = half(); // start on the second copy so there is room to drag back
    el.scrollLeft = pos;
    let last = performance.now();
    let raf = 0;

    const wrap = () => {
      const h = half();
      if (!h) return;
      if (el.scrollLeft >= h * 2 - el.clientWidth) el.scrollLeft -= h;
      else if (el.scrollLeft < 1) el.scrollLeft += h;
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const k = hold.current;
      const held = pausedRef.current || k.hover || k.focus || k.touch || k.drag || now < k.until;
      if (!held) {
        pos += (SPEED * dt) / 1000;
        const h = half();
        if (h && pos >= h * 2 - el.clientWidth) pos -= h; // keep pos fractional: browsers may round scrollLeft
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft; // follow wherever the visitor scrolled to
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Mouse drag (touch uses native swipe scrolling).
    let startX = 0;
    let startLeft = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      hold.current.drag = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!hold.current.drag) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
      wrap();
    };
    const up = () => {
      if (!hold.current.drag) return;
      hold.current.drag = false;
      hold.current.until = performance.now() + RESUME_MS;
      el.style.cursor = "";
    };
    const touchStart = () => (hold.current.touch = true);
    const touchEnd = () => {
      hold.current.touch = false;
      hold.current.until = performance.now() + RESUME_MS;
    };
    const wheel = () => (hold.current.until = performance.now() + RESUME_MS);

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("touchstart", touchStart, { passive: true });
    el.addEventListener("touchend", touchEnd);
    el.addEventListener("touchcancel", touchEnd);
    el.addEventListener("wheel", wheel, { passive: true });
    el.addEventListener("scroll", wrap, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("touchcancel", touchEnd);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("scroll", wrap);
    };
  }, [rows]);

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="inline-flex h-11 items-center gap-2 px-4 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFC83D]"
      >
        {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        {paused ? "Play" : "Pause"}
      </button>
      <p className="mt-2 text-xs text-slate-400">Drag or swipe the bar to move it yourself.</p>

      <div
        ref={box}
        tabIndex={0}
        role="region"
        aria-label="Petrol and diesel price per litre by city. Use the left and right arrow keys to scroll."
        onMouseEnter={() => (hold.current.hover = true)}
        onMouseLeave={() => (hold.current.hover = false)}
        onFocus={() => (hold.current.focus = true)}
        onBlur={() => (hold.current.focus = false)}
        className="mt-3 flex cursor-grab touch-pan-x select-none overflow-x-auto overscroll-x-contain border-y border-white/15 bg-[#0F1622] [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFC83D] [&::-webkit-scrollbar]:hidden"
      >
        <Items rows={rows} />
        <Items rows={rows} hidden />
      </div>
    </div>
  );
}
