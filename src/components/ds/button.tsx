// One primary button style (blue). Secondary is an outline. There is no amber or green button.
import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60";
const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-line bg-white text-navy-900 hover:bg-surface",
  // on dark backgrounds only
  inverse: "border border-white/40 bg-transparent text-white hover:bg-white/10",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button type="button" {...props} className={buttonClass(variant, className)} />;
}

export function ButtonLink({
  variant = "primary",
  className,
  href,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href"> & { variant?: ButtonVariant; href: string }) {
  return <Link href={href} {...props} className={buttonClass(variant, className)} />;
}
