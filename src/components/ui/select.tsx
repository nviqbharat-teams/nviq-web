"use client";

// Dropdown used across the site's forms.
// - Short lists (≤10 options, the lead forms): a small custom listbox styled like the
//   rest of the site (no browser-default menu) and no JavaScript library.
// - Long lists (states, RTOs) or `searchable`: a type-to-filter combobox, loaded on
//   demand so its library (@base-ui, ~60 KB gzip) only ships on pages that use it.
import * as React from "react";
import dynamic from "next/dynamic";
import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { isSquare, menuItemCls, menuPopupCls, triggerBase, triggerBox, type SelectProps } from "./select-shared";

export type { SelectOption } from "./select-shared";

const SearchableSelect = dynamic(() => import("./searchable-select"));

export function Select(props: SelectProps) {
  if (props.searchable ?? props.options.length > 10) return <SearchableSelect {...props} />;
  return <ListSelect {...props} />;
}

function ListSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select…",
  id,
  name,
  required,
  disabled,
  className,
  valueClassName,
  bare,
  "aria-label": ariaLabel,
}: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const [dropUp, setDropUp] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const typed = React.useRef({ text: "", at: 0 });
  const listId = React.useId();

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const square = isSquare(className);

  const openMenu = React.useCallback(
    (at?: number) => {
      if (disabled) return;
      const r = trigger.current?.getBoundingClientRect();
      if (r) {
        const below = window.innerHeight - r.bottom;
        setDropUp(below < 260 && r.top > below);
      }
      setActive(at ?? (selectedIndex >= 0 ? selectedIndex : 0));
      setOpen(true);
    },
    [disabled, selectedIndex],
  );

  const close = React.useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  }, []);

  const choose = (i: number) => {
    const o = options[i];
    if (o) onValueChange(o.value);
    close();
  };

  // Close on outside click.
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open, close]);

  // Keep the highlighted option in view.
  React.useEffect(() => {
    if (!open || active < 0) return;
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.min(last, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.max(0, i - 1));
        return;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        return;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open && active >= 0) choose(active);
        else openMenu();
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          close();
        }
        return;
      case "Tab":
        if (open) close(false);
        return;
    }
    // Type-ahead: jump to the first option starting with the typed letters.
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = Date.now();
      const t = typed.current;
      t.text = (now - t.at > 600 ? "" : t.text) + e.key.toLowerCase();
      t.at = now;
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (hit >= 0) {
        if (open) setActive(hit);
        else onValueChange(options[hit].value);
      }
    }
  };

  return (
    <div ref={root} className="relative w-full">
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-required={required || undefined}
        disabled={disabled}
        data-popup-open={open ? "" : undefined}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onKeyDown}
        className={cn(triggerBase, !bare && triggerBox, bare && "bg-transparent", className)}
      >
        <span className={cn("min-w-0 flex-1 truncate", !selected && "text-slate-400", valueClassName)}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-slate-500 transition-transform duration-200",
            open && "rotate-180 text-[#1D5BD8]",
          )}
        />
      </button>
      {(name || required) && (
        // Invisible but not type=hidden, so the browser still enforces `required`
        // (its "Please select" bubble anchors under the trigger); focus goes to the trigger.
        <input
          aria-hidden="true"
          tabIndex={-1}
          name={name}
          required={required}
          disabled={disabled}
          value={selected?.value ?? ""}
          onChange={() => {}}
          onFocus={() => trigger.current?.focus()}
          className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
        />
      )}

      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label={ariaLabel ?? placeholder}
          tabIndex={-1}
          className={cn(
            menuPopupCls(square),
            "absolute inset-x-0 z-50 max-h-72 min-w-[12rem] overflow-y-auto overscroll-contain p-1",
            dropUp ? "bottom-full mb-1.5" : "top-full mt-1.5",
          )}
        >
          {options.map((o, i) => {
            const isSel = i === selectedIndex;
            return (
              <li
                key={o.value || `__${i}`}
                id={`${listId}-${i}`}
                data-index={i}
                role="option"
                aria-selected={isSel}
                data-highlighted={i === active ? "" : undefined}
                data-selected={isSel ? "" : undefined}
                onMouseMove={() => active !== i && setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation();
                  choose(i);
                }}
                className={menuItemCls(square)}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{o.label}</span>
                  {o.hint && <span className="mt-0.5 block truncate text-xs font-normal text-slate-500">{o.hint}</span>}
                </span>
                <span className="flex size-4 shrink-0 items-center justify-center">
                  {isSel && <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
