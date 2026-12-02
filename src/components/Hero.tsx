import { enlacesApp, whatsappUrl } from "@/data/site";
import TelefonoMockup from "./TelefonoMockup";

export default function Hero() {
  const hayApps = enlacesApp.playStore !== "" || enlacesApp.appStore !== "";

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
            <span className="size-2 rounded-full bg-brand-gold" aria-hidden="true" />
            Rastreo GPS en Maracaibo
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Sabe dónde está cada carro, moto o persona, en tiempo real.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Con un dispositivo GPS ves la ubicación en el mapa, la velocidad y si el motor está encendido,
            desde tu celular.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl("Hola, quiero información sobre Maracaibo Tracker")}
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand-gold px-6 font-semibold text-brand-navy transition hover:brightness-95"
            >
              Hablar por WhatsApp
            </a>
            <a
              href="#planes"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-surface px-6 font-semibold transition hover:bg-background"
            >
              Ver planes
            </a>
          </div>
          {hayApps && (
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {enlacesApp.playStore && (
                <a href={enlacesApp.playStore} className="font-medium text-brand-blue underline-offset-4 hover:underline dark:text-brand-gold">
                  Descargar en Google Play
                </a>
              )}
              {enlacesApp.appStore && (
                <a href={enlacesApp.appStore} className="font-medium text-brand-blue underline-offset-4 hover:underline dark:text-brand-gold">
                  Descargar en App Store
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <TelefonoMockup />
        </div>
      </div>
    </section>
  );
}
