"use client";

import { useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { whatsappUrl } from "@/data/site";

const enlaces = [
  { href: "#funciones", label: "Funciones" },
  { href: "#planes", label: "Planes" },
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#soporte", label: "Soporte" },
  { href: "#preguntas", label: "Preguntas" },
];

export default function Header({ prefijo = "" }: { prefijo?: string }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href={`${prefijo}#inicio`} className="flex items-center gap-3">
          <Logo className="h-12 w-auto" priority />
          <span className="font-bold text-brand-navy dark:text-foreground">Maracaibo Tracker</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {enlaces.map((enlace) => (
            <a key={enlace.href} href={`${prefijo}${enlace.href}`} className="text-sm font-medium text-muted transition hover:text-foreground">
              {enlace.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={whatsappUrl("Hola, quiero información sobre Maracaibo Tracker")}
            className="hidden h-10 items-center rounded-full bg-brand-gold px-5 text-sm font-semibold text-brand-navy transition hover:brightness-95 sm:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label="Abrir menú"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5" aria-hidden="true">
              {menuAbierto ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav id="menu-movil" aria-label="Menú móvil" className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {enlaces.map((enlace) => (
              <a
                key={enlace.href}
                href={`${prefijo}${enlace.href}`}
                onClick={() => setMenuAbierto(false)}
                className="border-b border-border py-3 text-base font-medium last:border-b-0"
              >
                {enlace.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
