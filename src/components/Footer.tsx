"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Mail, Phone, ShoppingBag } from "lucide-react";
import { ContactSheet } from "@/components/contact-sheet";
import { container } from "@/components/shop/screen";
import { storeConfig } from "@/lib/store-config";
import { useStore } from "@/lib/store";

const whatsapp = `https://wa.me/${storeConfig.supportPhone.replace(/\D/g, "")}`;

const columns: { title: string; links: { href: string; label: string; fullLoad?: boolean }[] }[] = [
  {
    title: "Accesos & Registro",
    links: [
      { href: "/login", label: "Iniciar Sesión" },
      { href: "/registro", label: "Registrarse" },
      { href: "/login?role=mayorista", label: "Acceso Mayoristas" },
      { href: "/registro", label: "Inscribirse como Mayorista" },
    ],
  },
  {
    title: "Choferes & App",
    links: [
      // A full page load, so the browser reads the drivers' manifest before offering to install.
      { href: "/instalar-app", label: "Instalar Acceso Directo (Choferes)", fullLoad: true },
      { href: "/driver", label: "Acceso Choferes" },
      { href: "/driver/registro", label: "Inscribirse como Chofer" },
    ],
  },
  {
    title: "Soporte",
    links: [
      { href: "/ayuda", label: "Centro de Ayuda" },
      { href: "/preguntas-frecuentes", label: "Preguntas Frecuentes" },
      { href: whatsapp, label: "Contacto / WhatsApp", fullLoad: true },
    ],
  },
];

const legal = [
  { href: "/terminos", label: "Términos y Condiciones" },
  { href: "/privacidad", label: "Política de Privacidad" },
  { href: "/admin", label: "Acceso Administrador" },
];

const linkClass = "inline-flex min-h-9 items-center text-sm text-quiet transition-colors hover:text-brand hover:underline";

export function Footer() {
  const { storeName } = useStore();
  // The sign-in screen is full-page. Asked from the route: hidden earlier pages stay in the DOM, so CSS can't tell.
  if (useSelectedLayoutSegment() === "login") return null;
  return (
    <footer className="mt-6 border-t border-line bg-transparent text-ink">
      <div className={`${container} grid grid-cols-2 items-start gap-x-4 gap-y-8 pt-10 pb-8 lg:grid-cols-4 lg:gap-x-8`}>
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xl font-extrabold text-logo">
            <ShoppingBag size={24} strokeWidth={2.5} aria-hidden className="text-logo" />
            {storeName}
          </p>
          <p className="mt-3 text-sm text-quiet">{storeConfig.tagline}</p>
          <ul className="mt-3 text-xs text-quiet sm:text-sm">
            <li className="flex min-h-9 items-center gap-2"><Phone size={16} className="shrink-0" />{storeConfig.supportPhone}</li>
            <li className="flex min-h-9 items-center gap-2"><Mail size={16} className="shrink-0" /><span className="min-w-0 wrap-anywhere">{storeConfig.supportEmail}</span></li>
          </ul>
          <ContactSheet />
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-2 font-bold text-ink">{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.fullLoad ? (
                    <a href={link.href} className={linkClass}>{link.label}</a>
                  ) : (
                    <Link href={link.href} className={linkClass}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {/* Extra room on phones so the fixed bottom bar never covers the last links. */}
      <div className={`${container} pb-28 md:pb-10`}>
        <nav aria-label="Legal y administración" className="flex flex-wrap justify-center gap-x-6 border-t border-line pt-4 text-center">
          {legal.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>{link.label}</Link>
          ))}
        </nav>
        <p className="pt-2 text-center text-xs text-quiet">© 2026 {storeName}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
