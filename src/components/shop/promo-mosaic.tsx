import Image from "next/image";
import Link from "next/link";
import { HandCoins, Smartphone, Tag, Truck } from "lucide-react";
import { BrandMark } from "@/components/shop/brand-mark";
import { storeConfig } from "@/lib/store-config";

// Why buy here, never single products. Only claims the app actually keeps: change them with the store's real terms.
const reasons = [
  { icon: Smartphone, surface: "bg-brand", title: "Fácil y sin cuenta", text: "Elige y pide desde tu celular." },
  { icon: Truck, surface: "bg-sapphire", title: "Envío a tu puerta", text: `Hasta ${storeConfig.maxDistanceKm} km, con seguimiento.` },
  { icon: Tag, surface: "bg-cta", title: "Precios claros", text: "En pesos, sin vueltas." },
  { icon: HandCoins, surface: "bg-bloom", title: "Paga al recibir", text: "Cuando el pedido está en tus manos." },
];
const photos = [
  { image: "/banners/familia.jpg", title: "Más tiempo en casa", text: "Haz las compras sin salir.", href: "/productos" },
  { image: "/products/hero-fresas.png", title: "¿Tienes un negocio?", text: "Compra por volumen como mayorista.", href: "/registro" },
];

/** Four colored reason boxes, always on one row. Phones show icon and title only. */
export function Reasons({ storeName }: { storeName: string }) {
  return (
    <section aria-labelledby="por-que" className="pt-6 md:pt-10">
      <h2 id="por-que" className="mb-3 text-lg font-bold md:text-2xl">¿Por qué comprar en {storeName}?</h2>
      <ul data-testid="reasons" className="grid grid-cols-4 gap-2 md:gap-4">
        {reasons.map(({ icon: Icon, surface, title, text }) => (
          <li key={title} className={`hover-lift on-dark relative flex min-h-24 flex-col justify-end gap-1 rounded-lg p-2 text-card md:min-h-36 md:p-4 ${surface}`}>
            <BrandMark name={storeName} className="absolute top-3 right-3 hidden! opacity-80 md:flex!" />
            <Icon size={24} aria-hidden />
            <span className="block text-[0.6875rem] leading-tight font-bold md:text-base">{title}</span>
            <span className="hidden text-sm md:block">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Two photo promotions side by side, lower on the page. */
export function PromoPair({ storeName }: { storeName: string }) {
  return (
    <section aria-label="Promociones" className="pt-6 md:pt-10">
      <ul data-testid="promo-pair" className="grid gap-3 md:grid-cols-2 md:gap-4">
        {photos.map((item) => (
          <li key={item.title} className="hover-lift on-dark relative min-h-56 overflow-hidden rounded-lg bg-brand text-card md:min-h-72">
            <Link href={item.href} className="press absolute inset-0">
              <Image src={item.image} alt="" fill sizes="(min-width: 48rem) 50vw, 100vw" className="object-cover" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-stripe/80 via-stripe/20 to-stripe/40" />
              <BrandMark name={storeName} className="absolute top-3 left-3" />
              <span className="absolute inset-x-0 bottom-0 block p-4">
                <span className="block text-lg leading-tight font-extrabold md:text-2xl">{item.title}</span>
                <span className="mt-1 block text-sm">{item.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
