"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Button } from "@astryxdesign/core/Button";
import { BrandMark } from "@/components/shop/brand-mark";
import { Carousel, type CarouselHandle } from "@astryxdesign/core/Carousel";
import type { CategoryId } from "@/lib/types";

const wide = "(min-width: 48rem)";

/**
 * Home hero: five swipeable slides, one per palette color, each with a photo fading in from the right.
 * Advances on its own; stops while hovered or focused, when paused, and under reduced motion.
 */
export function Hero({ storeName, photo, onSelect }: { storeName: string; photo: (productId: string) => string | undefined; onSelect: (category: CategoryId | "ofertas") => void }) {
  const slides = [
    { surface: "on-dark bg-brand text-card", title: `${storeName}, tu mercado de barrio en casa`, text: "Café, frutas, verduras y carnes elegidas para tu despensa. Pide sin crear una cuenta y paga al recibir.", action: "Comprar Ahora", image: photo("1"), href: "/productos" },
    { surface: "on-dark bg-cta text-card", title: "Ofertas de la semana", text: "Fruta de temporada a buen precio para llenar tu cocina.", action: "Ver ofertas", image: photo("5"), category: "ofertas" as const },
    { surface: "on-dark bg-bloom text-card", title: "Café y té para empezar el día", text: "Café de altura molido y té verde en hojas.", action: "Ver almacén", image: photo("2"), category: "almacen" as const },
    { surface: "on-dark cat-carniceria bg-(--cat) text-card", title: "Carnes para la plancha", text: "Cortes limpios que se entregan refrigerados.", action: "Ver carnicería", image: photo("4"), category: "carniceria" as const },
    { surface: "bg-sun text-ink", title: "¿Compras por mayor?", text: "Crea tu cuenta mayorista y accede a precios por volumen.", action: "Inscribirme", image: photo("10"), href: "/registro" },
  ];
  const carousel = useRef<CarouselHandle>(null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setPaused] = useState(false);
  const [isHeld, setHeld] = useState(false);
  const isReducedMotion = useReducedMotion();
  // Arrows from `md` only: on phones people swipe or tap a dot.
  const isWide = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(wide);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(wide).matches,
    () => false,
  );
  const isPlaying = !isPaused && !isHeld && !isReducedMotion;
  const count = slides.length;

  // Restarts after every slide change, so a swipe or a dot gets the full wait too.
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      if (!document.hidden) carousel.current?.scrollTo((current + 1) % count);
    }, 5000);
    return () => clearTimeout(timer);
  }, [isPlaying, current, count]);

  return (
    // Scroll events don't bubble, so the carousel's inner scroller is read in the capture phase.
    <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)} onScrollCapture={(event) => { const { scrollLeft, clientWidth } = event.target as HTMLElement; setCurrent(Math.round(Math.abs(scrollLeft) / clientWidth)); }}>
    <Carousel handleRef={carousel} label="Destacados" gap={0} hasSnap hasLoop hasEdgeFade={false} hasButtons={isWide} className="w-full overflow-hidden rounded-lg [&_[aria-roledescription=slide]]:w-full">
      {slides.map((slide, index) => {
        const Title = index === 0 ? "h2" : "h3";
        const { category } = slide;
        return (
          <div key={slide.title} data-testid="hero-slide" className={`relative w-full shrink-0 self-stretch overflow-hidden rounded-lg ${slide.surface}`}>
            {slide.image && (
              <div aria-hidden className="absolute inset-0 md:left-auto md:w-1/2 md:mask-l-from-30% md:mask-l-to-100%">
                <Image src={slide.image} alt="" fill sizes="(min-width: 48rem) 720px, 100vw" loading={index === 0 ? "eager" : "lazy"} className="object-cover" />
              </div>
            )}
            {/* Phones: the slide color rises from the bottom under the text and leaves the photo clear on top. */}
            <span aria-hidden className="absolute inset-0 bg-inherit mask-t-from-20% mask-t-to-48% md:hidden" />
            <span aria-hidden className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-stripe/60 to-transparent md:hidden" />
            <div className="relative flex h-[27rem] flex-col items-start justify-end px-6 pb-6 md:h-96 md:max-w-[60%] md:justify-center md:px-16 md:py-6">
            <BrandMark name={storeName} large className={`absolute top-4 left-4 md:static md:mb-3 ${index === slides.length - 1 ? "text-card! md:text-ink!" : ""}`} />
            <Title id={index === 0 ? "tienda" : undefined} className="text-2xl leading-tight font-extrabold text-inherit md:text-4xl lg:text-5xl">{slide.title}</Title>
            <p className="mt-3 max-w-xl text-sm text-inherit md:text-lg">{slide.text}</p>
            <div className="mt-7 hidden md:block">
              <Button
                label={slide.action}
                variant="primary"
                size="lg"
                href={slide.href}
                onClick={category ? () => onSelect(category) : undefined}
                className={`rounded-lg ${index === slides.length - 1 ? "bg-brand text-card hover:bg-brand-hover" : "cta-on-brand"}`}
              />
            </div>
            </div>
          </div>
        );
      })}
    </Carousel>
    <div className="flex justify-center pt-2">
      {slides.map((slide, index) => (
        <button key={slide.title} type="button" aria-label={`Ir a la diapositiva ${index + 1}`} aria-current={index === current ? "true" : undefined} onClick={() => carousel.current?.scrollTo(index)} className="press grid size-6 place-items-center">
          <span className={`size-2 rounded-lg bg-brand transition-[transform,opacity] ${index === current ? "scale-125" : "opacity-30"}`} />
        </button>
      ))}
      {!isReducedMotion && (
        <button type="button" aria-label={isPaused ? "Reanudar diapositivas" : "Pausar diapositivas"} onClick={() => setPaused(!isPaused)} className="press ml-2 grid size-6 place-items-center text-brand">
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      )}
    </div>
    </div>
  );
}
