// App promo: inline band, never a popup. Play link carries placement as utm_medium.
import { Smartphone } from "lucide-react";
import GooglePlayBadge from "@/components/app/google-play-badge";

export function AppBanner({
  placement,
  title = "See your vehicle live on your phone",
  text = "The NViQ app is free with every VLTD plan.",
}: {
  placement: string;
  title?: string;
  text?: string;
}) {
  return (
    <aside className="rounded-[var(--radius-card)] border border-line bg-brand-50 p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
      <div className="flex items-start gap-4">
        <Smartphone className="mt-1 size-8 flex-none text-brand-600" aria-hidden="true" />
        <div>
          <h2 className="text-2xl font-bold text-navy-900">{title}</h2>
          <p className="mt-1 text-ink-muted">{text}</p>
        </div>
      </div>
      <div className="mt-4 md:mt-0">
        <GooglePlayBadge placement={placement} />
      </div>
    </aside>
  );
}
