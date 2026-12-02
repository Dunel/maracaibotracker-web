const valores = [
  { titulo: "Confianza", texto: "Datos claros y reales de tu equipo, sin sorpresas." },
  { titulo: "Cercanía", texto: "Somos de Maracaibo y atendemos a nuestros clientes de cerca." },
  { titulo: "Seguridad", texto: "Protegemos lo que más te importa, con control total desde tu celular." },
  { titulo: "Compromiso", texto: "Te ayudamos a renovar y a resolver cualquier duda." },
];

const testimonios = [
  {
    texto: "Desde que instalamos el rastreo sabemos en tiempo real dónde está cada unidad de la flota.",
    autor: "Cliente de flota, Maracaibo",
  },
  {
    texto: "El control del motor me da tranquilidad. Todo se confirma antes de enviar el comando.",
    autor: "Propietario de vehículo, Maracaibo",
  },
];

export default function QuienesSomos() {
  return (
    <section id="nosotros" className="scroll-mt-20 border-t border-border bg-surface py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-gold">Quiénes somos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Una empresa venezolana que cuida tu tranquilidad</h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-background p-6">
            <h3 className="text-lg font-semibold">Misión</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Ofrecer rastreo GPS confiable y fácil de usar, para que personas y empresas de Maracaibo sepan siempre dónde están sus vehículos y su gente.
            </p>
          </article>
          <article className="rounded-2xl border border-border bg-background p-6">
            <h3 className="text-lg font-semibold">Visión</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Ser la plataforma de rastreo de referencia en Venezuela, reconocida por su cercanía, su tecnología y su servicio.
            </p>
          </article>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map((valor) => (
            <div key={valor.titulo} className="rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-brand-blue dark:text-brand-gold">{valor.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{valor.texto}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-2xl font-bold tracking-tight">Lo que dicen nuestros clientes</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {testimonios.map((testimonio) => (
            <figure key={testimonio.autor} className="rounded-2xl bg-background p-6">
              <blockquote className="text-lg leading-relaxed">“{testimonio.texto}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium text-muted">— {testimonio.autor}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
