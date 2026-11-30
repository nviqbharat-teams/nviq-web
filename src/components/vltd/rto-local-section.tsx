import Image from "next/image";
import { MapPin, Wrench, Quote } from "lucide-react";
import type { RtoLocalContent } from "@/data/rto-local";
import { Section, SectionHead, textLink } from "@/components/landing/kit";

type Props = { local: RtoLocalContent; rtoCode: string; cityName: string };

/** First-hand local content for an RTO page. Renders only the parts that exist. */
export default function RtoLocalSection({ local, rtoCode, cityName }: Props) {
  const { nearestAts, technician, photos, reviews, localVehicles } = local;
  if (!nearestAts && !technician && !photos?.length && !reviews?.length && !localVehicles?.length) return null;

  return (
    <Section tone="grey" labelledBy="local-title">
      <SectionHead id="local-title" title={`Our work in ${cityName}`} sub={`Fitments, people and places around ${rtoCode}.`} />

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {technician && (
          <div>
            <p className="flex items-center gap-2 font-semibold">
              <Wrench className="h-4 w-4 text-[#1D5BD8]" aria-hidden="true" />
              Your technician: {technician.firstName}
            </p>
            <p className="mt-2 leading-relaxed text-slate-700">
              Fits devices across {technician.areas.join(", ")}
              {technician.since ? `, since ${technician.since}` : ""}.
            </p>
          </div>
        )}
        {nearestAts && (
          <div>
            <p className="flex items-center gap-2 font-semibold">
              <MapPin className="h-4 w-4 text-[#1D5BD8]" aria-hidden="true" />
              Nearest fitness testing station (ATS)
            </p>
            <p className="mt-2 leading-relaxed text-slate-700">
              {nearestAts.name}
              {nearestAts.address ? `, ${nearestAts.address}` : ""}
            </p>
            {nearestAts.note && <p className="mt-1 text-sm text-slate-600">{nearestAts.note}</p>}
            {nearestAts.mapUrl && (
              <a href={nearestAts.mapUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm ${textLink}`}>
                Open in Maps
              </a>
            )}
          </div>
        )}
        {localVehicles && localVehicles.length > 0 && (
          <div>
            <p className="font-semibold">Vehicles we fit most at {rtoCode}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              {localVehicles.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {photos && photos.length > 0 && (
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <figure key={p.src}>
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              {p.caption && <figcaption className="mt-2 text-sm text-slate-600">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {reviews && reviews.length > 0 && (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <blockquote key={`${r.name}-${r.date}`} className="border-l-4 border-[#1D5BD8] bg-white p-5">
              <Quote className="h-4 w-4 text-[#1D5BD8]" aria-hidden="true" />
              <p className="mt-2 leading-relaxed text-slate-700">{r.text}</p>
              <footer className="mt-3 text-sm text-slate-500">
                {r.name}
                {r.vehicle ? `, ${r.vehicle}` : ""} · {r.date}
              </footer>
            </blockquote>
          ))}
        </div>
      )}
    </Section>
  );
}
