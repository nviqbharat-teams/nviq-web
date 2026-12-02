"use client";

// Dropdown with tick boxes, for "pick all that apply" questions. The trigger shows
// what is picked ("Fitness, Permit +2"); the menu stays open while ticking and closes
// on Done, Escape or a click outside. No library: a button plus a listbox.
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type MultiOption = { value: string; label: string };

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select…",
  doneLabel = "Done",
  "aria-label": ariaLabel,
  className,
}: {
  options: readonly MultiOption[];
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  doneLabel?: string;
  "aria-label"?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const picked = options.filter((o) => value.includes(o.value));
  const summary =
    picked.length === 0 ? placeholder : picked.length <= 2 ? picked.map((o) => o.label).join(", ") : `${picked[0].label}, ${picked[1].label} +${picked.length - 2}`;

  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex w-full items-center justify-between gap-2 text-left",
          className,
          picked.length === 0 && "text-slate-400",
          "pr-10"
        )}
      >
        <span className="truncate">{summary}</span>
        <ChevronDown className={cn("pointer-events-none absolute right-3 h-4 w-4 text-slate-500 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-1 border border-slate-300 bg-white shadow-lg">
          <ul id={listId} role="listbox" aria-multiselectable="true" aria-label={ariaLabel} className="max-h-72 overflow-y-auto py-1">
            {options.map((o) => {
              const on = value.includes(o.value);
              return (
                <li key={o.value} role="option" aria-selected={on}>
                  <button
                    type="button"
                    onClick={() => toggle(o.value)}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-[#18202E] hover:bg-slate-50 focus-visible:bg-slate-100 focus-visible:outline-none",
                      on && "font-semibold"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn("flex h-4.5 w-4.5 shrink-0 items-center justify-center border", on ? "border-[#1D5BD8] bg-[#1D5BD8] text-white" : "border-slate-400")}
                    >
                      {on && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    {o.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-slate-200 p-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
              className="h-10 w-full bg-[#18202E] text-sm font-bold text-white hover:bg-black"
            >
              {doneLabel}
              {picked.length > 0 ? ` (${picked.length})` : ""}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
