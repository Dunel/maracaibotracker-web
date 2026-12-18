import { empresa, whatsappUrl } from "@/data/site";

export default function Soporte() {
  return (
    <section id="soporte" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-brand-navy p-8 text-white md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-gold">Soporte</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">¿Necesitas renovar o tienes una duda?</h2>
            <p className="mt-4 leading-relaxed text-white/80">
              Escríbenos por WhatsApp para renovar tu suscripción, pedir ayuda con tu dispositivo o consultar cualquier tema.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <a
              href={whatsappUrl("Hola, necesito soporte con Maracaibo Tracker")}
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand-gold px-6 font-semibold text-brand-navy transition hover:brightness-95"
            >
              Escribir por WhatsApp
            </a>
            <p className="text-sm text-white/70">{empresa.whatsappVisible}</p>
            <a
              href={`mailto:${empresa.correo}`}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              Escribir por correo
            </a>
            <p className="text-sm text-white/70">{empresa.correo}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
