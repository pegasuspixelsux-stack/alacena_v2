"use client";

import { useState } from "react";
import { CircleHelp, Mail, MessageCircle, Phone } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { storeConfig } from "@/lib/store-config";

const phone = storeConfig.supportPhone.replace(/\D/g, "");
const options = [
  { icon: MessageCircle, label: "Escribir por WhatsApp", detail: storeConfig.supportPhone, href: `https://wa.me/${phone}` },
  { icon: Phone, label: "Llamar a la tienda", detail: storeConfig.supportPhone, href: `tel:+${phone}` },
  { icon: Mail, label: "Enviar un correo", detail: storeConfig.supportEmail, href: `mailto:${storeConfig.supportEmail}` },
  { icon: CircleHelp, label: "Centro de Ayuda", detail: "Preguntas y respuestas", href: "/ayuda" },
];

/** A "Contáctanos" button that opens a modal with every way to reach the store. */
export function ContactSheet() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="press mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-bold text-card hover:bg-brand-hover">
        <MessageCircle size={18} />
        Contáctanos
      </button>
      <Sheet isOpen={isOpen} onClose={() => setOpen(false)} title="Contáctanos">
        <ul className="flex flex-col gap-2 text-ink">
          {options.map(({ icon: Icon, label, detail, href }) => (
            <li key={label}>
              <a href={href} className="press flex items-center gap-3 rounded-lg bg-card p-3 shadow-card">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-sand text-brand">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-bold">{label}</span>
                  <span className="block text-xs text-quiet">{detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Sheet>
    </>
  );
}
