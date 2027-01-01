"use client";

// Animated home banner for / and /hi (replaces the old photo hero; everything below it is unchanged).
// Structure: rounded navy banner > H1 (real text, in the server HTML), one compact form row,
// and a shallow arc of 5 cards that rise in and then drift sideways in a seamless loop.
// All motion is CSS (home-hero.css) and only moves transform and opacity. This file only decides WHEN
// the loops run: they pause while the banner is off screen, the tab is hidden, a form field has
// focus, or the visitor pressed the pause button. prefers-reduced-motion is handled in the CSS.
//
// TODO(owner): the app card uses the existing /nviq-app-showcase.jpg render; replace it with a real
//   NViQ Live screenshot (public/profile/app-live.jpg) when available.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import HomeLeadForm from "@/components/home/home-lead-form";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";
import "./home-hero.css";

const T = {
  en: {
    sub: "For trucks, tippers, buses and taxis. Device, SIM and fitting in one yearly price.",
    formTitle: "Get your price",
    formNote: "Free to ask. Our team will contact you.",
    labels: { truck: "Truck", tipper: "Tipper", bus: "Bus", taxi: "Taxi", app: "NViQ Live app" },
    pause: "Pause moving cards",
    play: "Play moving cards",
    cards: "Vehicles we fit",
  },
  hi: {
    sub: "ट्रक, टिपर, बस और टैक्सी के लिए। डिवाइस, सिम और फिटिंग, एक सालाना रेट में।",
    formTitle: "अपना रेट पाएं",
    formNote: "पूछना मुफ़्त है। हमारी टीम आपसे संपर्क करेगी।",
    labels: { truck: "ट्रक", tipper: "टिपर", bus: "बस", taxi: "टैक्सी", app: "NViQ Live ऐप" },
    pause: "चलते कार्ड रोकें",
    play: "चलते कार्ड चलाएं",
    cards: "हम जिन गाड़ियों में फिट करते हैं",
  },
} as const;

export type CardDef = { src: string; pos: string; caption: string };

// Order: truck, tipper, bus, taxi, app screen.
const CARD_SRC = [
  { src: "/profile/truck-dusk.jpg", pos: "50% 62%", label: "truck" },
  { src: "/profile/tipper-dusk.jpg", pos: "50% 62%", label: "tipper" },
  { src: "/profile/bus-red.jpg", pos: "50% 55%", label: "bus" },
  { src: "/profile/taxi-evening.jpg", pos: "50% 60%", label: "taxi" },
  { src: "/nviq-app-showcase.jpg", pos: "17% 38%", label: "app" },
] as const;

const SETS = 4; // 4 copies of the 5 cards: wide enough for any screen, the loop moves by one copy

function Card({ def, eager }: { def: CardDef; eager: boolean }) {
  return (
    <div className="hb-face hb-face--photo">
      <Image
        src={def.src}
        alt=""
        fill
        sizes="(max-width: 700px) 112px, 224px"
        quality={70}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        style={{ objectPosition: def.pos }}
      />
      <span className="hb-cap">{def.caption}</span>
    </div>
  );
}

/** The banner itself. The home pages pass the VLTD copy and form; /rto-services passes its own (see rto-hero.tsx). */
export function HeroBanner({
  h1,
  sub,
  formTitle,
  formNote,
  form,
  cards,
  pause,
  play,
  cardsLabel,
  headingId = "hm-h1",
}: {
  h1: React.ReactNode;
  sub: string;
  formTitle?: string;
  formNote?: string;
  form: React.ReactNode;
  cards: CardDef[];
  pause: string;
  play: string;
  cardsLabel: string;
  headingId?: string;
}) {
  const t = { pause, play, cards: cardsLabel };
  const ref = useRef<HTMLElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    onVis();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const paused = userPaused || offscreen || hidden || focused;

  return (
    <div className="hb-wrap">
      <section ref={ref} className="hb" data-paused={paused ? "true" : "false"} aria-labelledby={headingId}>
        {/* background: navy base, a royal-blue layer that only fades in and out (opacity), two soft curved shapes on top */}
        <div className="hb-bg" aria-hidden="true">
          <span className="hb-blue" />
          <span className="hb-shape hb-shape--a" />
          <span className="hb-shape hb-shape--b" />
        </div>

        <div className="hb-main">
          <div className="hb-head hb-in" style={{ "--i": 0 } as React.CSSProperties}>
            <h1 id={headingId} className="hb-h1">
              {h1}
            </h1>
            <p className="hb-sub">{sub}</p>
          </div>

          <div
            className="hb-formwrap hb-in"
            style={{ "--i": 1 } as React.CSSProperties}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
            }}
          >
            {formTitle && <p className="hb-formtitle">{formTitle}</p>}
            {form}
            {formNote && <p className="hb-formnote">{formNote}</p>}
          </div>
        </div>

        <div className="hb-cards">
          <button
            type="button"
            className="hb-pause"
            aria-pressed={userPaused}
            aria-label={userPaused ? t.play : t.pause}
            title={userPaused ? t.play : t.pause}
            onClick={() => setUserPaused((v) => !v)}
          >
            {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
          <ul className="hb-track" aria-label={t.cards}>
            {Array.from({ length: SETS }, (_, s) =>
              cards.map((def, i) => (
                <li
                  key={`${s}-${i}`}
                  className="hb-card"
                  style={{ "--k": i - 2, "--n": i } as React.CSSProperties}
                  aria-hidden={s === 1 ? undefined : true}
                >
                  <div className="hb-rise">
                    {/* the copy that is on screen at load loads eagerly; the other copies and far cards are lazy */}
                    <Card def={def} eager={s === 1 && i <= 4} />
                  </div>
                </li>
              )),
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default function HomeHero({ lang = "en" }: { lang?: Lang }) {
  const c = HOME_COPY[lang];
  const t = T[lang];
  const cards: CardDef[] = CARD_SRC.map((d) => ({ src: d.src, pos: d.pos, caption: t.labels[d.label] }));
  return (
    <HeroBanner
      h1={
        <>
          {c.hero.h1Lead} <span className="hb-accent">{c.hero.h1Accent}</span>
        </>
      }
      sub={t.sub}
      formTitle={t.formTitle}
      formNote={t.formNote}
      form={<HomeLeadForm lang={lang} where="hero" anchorId="quick-lead" variant="banner" />}
      cards={cards}
      pause={t.pause}
      play={t.play}
      cardsLabel={t.cards}
    />
  );
}
