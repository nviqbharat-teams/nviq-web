// Types and class names shared by the native Select and the lazily loaded
// SearchableSelect. Kept free of @base-ui imports so the native path stays light.

export type SelectOption = {
  value: string;
  label: string;
  /** Optional second line shown under the label inside the searchable menu. */
  hint?: string;
};

export type SelectProps = {
  options: readonly SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  /** Submitted with native forms. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no associated <label htmlFor>. */
  "aria-label"?: string;
  /**
   * Show a search box inside the menu. Defaults to on for long lists
   * (more than 10 options). Searchable lists load @base-ui on demand.
   */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Classes for the control; merged over the defaults. */
  className?: string;
  /** Classes for the value text. */
  valueClassName?: string;
  /** Hide the default box styling (border, background, padding, height). */
  bare?: boolean;
};

export const triggerBase =
  "group/select relative flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 text-left outline-none select-none transition-[border-color,box-shadow,background-color] duration-150 disabled:cursor-not-allowed disabled:opacity-60 data-disabled:cursor-not-allowed data-disabled:opacity-60";

export const triggerBox =
  "h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 hover:border-slate-400 focus-visible:border-[#1D5BD8] focus-visible:ring-2 focus-visible:ring-[#1D5BD8]/25 data-popup-open:border-[#1D5BD8] data-popup-open:ring-2 data-popup-open:ring-[#1D5BD8]/25";

/** Square-cornered forms pass `rounded-none` on the control; the menu follows suit. */
export const isSquare = (className?: string) => /(^|\s)rounded-none(\s|$)/.test(className ?? "");

export const menuPopupCls = (square: boolean) =>
  `${square ? "rounded-none" : "rounded-xl"} border border-slate-200 bg-white text-slate-900 shadow-[0_18px_48px_-12px_rgba(15,23,42,0.28)] outline-none animate-in fade-in-0 zoom-in-95 duration-150`;

export const menuItemCls = (square: boolean) =>
  `relative flex w-full cursor-pointer scroll-my-1 items-center gap-3 ${square ? "rounded-none" : "rounded-lg"} px-3 py-2.5 text-sm leading-snug text-slate-800 outline-none select-none data-highlighted:bg-[#1D5BD8]/[0.08] data-highlighted:text-[#1D5BD8] data-selected:font-semibold data-selected:text-[#1D5BD8] data-disabled:cursor-not-allowed data-disabled:opacity-50`;
