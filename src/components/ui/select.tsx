"use client";

// Dropdown used across the site's forms.
// - Short lists (≤10 options, the lead forms): a styled native <select>. It opens the
//   phone's own picker and adds no JavaScript library to the page.
// - Long lists (states, RTOs) or `searchable`: a type-to-filter combobox, loaded on
//   demand so its library (@base-ui, ~60 KB gzip) only ships on pages that use it.
import * as React from "react";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { triggerBase, triggerBox, type SelectProps } from "./select-shared";

export type { SelectOption } from "./select-shared";

const SearchableSelect = dynamic(() => import("./searchable-select"));

export function Select(props: SelectProps) {
  const {
    options,
    value,
    onValueChange,
    placeholder = "Select…",
    id,
    name,
    required,
    disabled,
    searchable,
    className,
    valueClassName,
    bare,
    "aria-label": ariaLabel,
  } = props;

  if (searchable ?? options.length > 10) return <SearchableSelect {...props} />;

  const hasValue = options.some((o) => o.value === value);

  return (
    <span className="relative block w-full">
      <select
        id={id}
        name={name}
        required={required}
        disabled={disabled}
        aria-label={ariaLabel}
        value={hasValue ? value : ""}
        onChange={(e) => onValueChange(e.target.value)}
        className={cn(
          triggerBase,
          !bare && triggerBox,
          "appearance-none",
          bare && "bg-transparent",
          !hasValue && "text-slate-400",
          className,
          valueClassName,
          // Last, so a caller's px-* can't cover the chevron.
          bare ? "pr-7" : "pr-10",
        )}
      >
        {!hasValue && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-slate-900">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-slate-500",
          bare ? "right-1" : "right-3.5",
        )}
      />
    </span>
  );
}
