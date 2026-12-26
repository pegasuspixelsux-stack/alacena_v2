"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { BrandMark } from "@/components/shop/brand-mark";
import { storeConfig } from "@/lib/store-config";

/** The one sign-in screen behind /login, /admin/login and /driver/login. */
export function LoginForm({
  title,
  subtitle,
  identifier,
  secretLabel,
  hint,
  registerLink,
  cover,
  onSubmit,
}: {
  title: string;
  subtitle: string;
  identifier: { label: string; type: "email" | "tel"; initial: string };
  secretLabel: string;
  hint: string;
  registerLink?: { href: string; label: string };
  /** Customer sign-in: full photo background, brand on the left, form column on the right, guest option. */
  cover?: { company: string; image: string };
  /** Returns false when the credentials don't match. */
  onSubmit: (id: string, secret: string) => boolean;
}) {
  const [id, setId] = useState(identifier.initial);
  const [secret, setSecret] = useState("");
  const [hasFailed, setFailed] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const ok = onSubmit(id, secret);
    setFailed(!ok);
    if (ok) setSecret("");
  };
  const fields = (
    <>
      <TextInput label={identifier.label} type={identifier.type} autoComplete={identifier.type} value={id} onChange={setId} />
      <TextInput label={secretLabel} type="password" autoComplete="current-password" value={secret} onChange={setSecret} status={hasFailed ? { type: "error", message: "Los datos no coinciden." } : undefined} />
      <Button type="submit" label="Entrar" variant="primary" size="lg" width="100%" />
      <p className="text-sm text-quiet">{hint}</p>
      {registerLink && (
        <Link href={registerLink.href} className="text-center text-sm font-semibold text-brand">{registerLink.label}</Link>
      )}
    </>
  );

  if (cover) {
    return (
      <main className="relative flex min-h-[calc(100dvh-25px)] flex-col md:grid md:grid-cols-2">
        <Image src={cover.image} alt="" fill preload sizes="100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-stripe/70 via-stripe/20 to-stripe/60" />
        <div className="on-dark relative flex flex-1 flex-col justify-between gap-6 p-6 text-card md:p-10">
          <Link href="/" aria-label={cover.company}>
            <BrandMark name={cover.company} large />
          </Link>
          <p className="hidden text-xs text-inherit md:block">{storeConfig.platform}</p>
        </div>
        <div className="on-dark relative flex flex-col justify-center rounded-t-lg bg-stripe/25 px-6 py-8 text-card backdrop-blur-sm md:rounded-none md:px-12 [&_a]:text-card [&_label]:text-card [&_label_*]:text-card [&_p]:text-card">
          <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-4">
            <p className="flex flex-col items-center gap-2 text-3xl font-extrabold tracking-tight">
              <span aria-hidden className="grid size-16 place-items-center rounded-lg bg-brand">
                <ShoppingBag size={34} className="text-card" />
              </span>
              {cover.company}
            </p>
            <h1 className="text-center text-2xl leading-tight font-extrabold tracking-tight md:text-3xl">{title}</h1>
            <p className="text-center text-sm text-quiet">{subtitle}</p>
            {fields}
            <div className="flex flex-col gap-2 border-t border-card/40 pt-4">
              <p className="text-sm text-quiet">¿Compras por menor? No necesitas registrarte.</p>
              <Link href="/" className="press flex min-h-11 items-center justify-center rounded-lg border border-card text-sm font-bold">Continuar como invitado</Link>
            </div>
          </form>
        </div>
        <p className="on-dark relative px-6 py-3 text-xs text-card md:hidden">{storeConfig.platform}</p>
      </main>
    );
  }

  return (
    <main className="on-dark flex min-h-dvh flex-col justify-end bg-brand md:items-center md:justify-center md:p-8">
      <div className="w-full md:max-w-md">
        <div className="px-6 pt-[calc(3rem+env(safe-area-inset-top,0px))] pb-10 text-card md:pt-0">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight">{title}</h1>
          <p className="mt-3 text-card/70">{subtitle}</p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-t-lg bg-card px-6 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] text-ink md:rounded-lg">
          {fields}
          <Link href="/" className="text-center text-sm font-semibold text-brand">Volver a la tienda</Link>
        </form>
      </div>
    </main>
  );
}
