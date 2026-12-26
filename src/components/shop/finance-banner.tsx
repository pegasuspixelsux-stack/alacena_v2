"use client";

import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
import { BrandMark } from "@/components/shop/brand-mark";
import { storeConfig } from "@/lib/store-config";

/** House credit card and financing banner: a family photo fading into the brand color. */
export function FinanceBanner({ storeName }: { storeName: string }) {
  return (
    <section aria-labelledby="tarjeta" className="pt-6 md:pt-10">
      <div className="on-dark relative aspect-square overflow-hidden rounded-lg bg-brand text-card md:aspect-auto">
        <div className="absolute inset-0 md:left-auto md:w-3/5">
          <Image src="/banners/familia.jpg" alt="Familia sonriendo en su cocina con frutas y jugo" fill sizes="(min-width: 48rem) 60vw, 100vw" className="object-cover md:mask-l-from-50% md:mask-l-to-100%" />
        </div>
        {/* Phones: a square photo, big logo top left, the color rising under text and button on one row. */}
        <span aria-hidden className="absolute inset-0 bg-inherit mask-t-from-25% mask-t-to-55% md:hidden" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-stripe/60 to-transparent md:hidden" />
        <BrandMark name={storeName} large className="absolute top-4 left-4 md:hidden!" />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 px-4 pb-5 md:relative md:min-h-80 md:max-w-[55%] md:flex-col md:items-start md:justify-center md:gap-0 md:px-12 md:py-10">
          <div className="min-w-0 flex-1 md:flex-none">
            <BrandMark name={storeName} className="mb-3 hidden! md:flex!" />
            <h2 id="tarjeta" className="text-xl leading-tight font-extrabold md:text-4xl">Tarjeta {storeName}</h2>
            <p className="mt-2 text-xs text-inherit md:mt-3 md:text-lg">
              {storeConfig.houseCardDiscount}% de descuento pagando con la tarjeta de la casa. Pregunta por las opciones de financiación.
            </p>
          </div>
          <div className="shrink-0 md:mt-5">
            <Button label="Consultar" variant="primary" size="lg" href="/ayuda" className="cta-on-brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
