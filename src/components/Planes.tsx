import { dispositivos, suscripciones, type Plan } from "@/data/planes";
import { whatsappUrl } from "@/data/site";

function TarjetaPlan({ plan }: { plan: Plan }) {
  return (
    <article
      className={`flex flex-col rounded-2xl border p-6 ${
        plan.destacado ? "border-brand-gold bg-surface shadow-lg ring-2 ring-brand-gold/40" : "border-border bg-surface"
      }`}
    >
      <h3 className="font-semibold">{plan.nombre}</h3>
      <p className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-bold">${plan.precio}</span>
        <span className="text-sm text-muted">{plan.periodo}</span>
      </p>
      {plan.nota && <p className="mt-3 text-sm font-medium text-brand-blue dark:text-brand-gold">{plan.nota}</p>}
      <a
        href={whatsappUrl(`Hola, quiero contratar: ${plan.nombre} ($${plan.precio})`)}
        className={`mt-auto inline-flex h-11 items-center justify-center rounded-full font-semibold transition ${
          plan.destacado
            ? "bg-brand-gold text-brand-navy hover:brightness-95"
            : "border border-border hover:bg-background"
        }`}
      >
        Contratar
      </a>
    </article>
  );
}

export default function Planes() {
  return (
    <section id="planes" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-gold">Planes y precios</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Elige el plan que se ajusta a tu equipo</h2>
        </div>

        <h3 className="mt-12 text-lg font-semibold">Suscripción de rastreo</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {suscripciones.map((plan) => (
            <TarjetaPlan key={plan.nombre} plan={plan} />
          ))}
        </div>

        <h3 className="mt-14 text-lg font-semibold">Dispositivos GPS</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {dispositivos.map((plan) => (
            <TarjetaPlan key={plan.nombre} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
