const funciones = [
  {
    titulo: "Rastreo en tiempo real",
    texto: "Un marcador por cada dispositivo en el mapa, con icono de carro, moto, persona o teléfono.",
  },
  {
    titulo: "Ruta del día",
    texto: "Mira el recorrido de hoy como línea de color y la distancia total en kilómetros.",
  },
  {
    titulo: "Detalle del dispositivo",
    texto: "Velocidad, última actualización, estado del motor e IMEI. Navega con Google Maps, Waze o tu navegador.",
  },
  {
    titulo: "Control del motor",
    texto: "Corta o restaura el encendido del vehículo. Siempre te pedimos confirmación antes de enviar el comando.",
  },
  {
    titulo: "Historial de recorridos",
    texto: "Consulta los trayectos pasados por rango de fechas cuando lo necesites.",
  },
  {
    titulo: "Mis dispositivos",
    texto: "Todos tus equipos en una sola lista, para revisar cada uno con un toque.",
  },
];

export default function Funciones() {
  return (
    <section id="funciones" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-gold">Funciones</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Todo lo que necesitas para saber dónde está tu equipo</h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {funciones.map((funcion, indice) => (
            <article key={funcion.titulo} className="rounded-2xl border border-border bg-background p-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-navy font-bold text-brand-gold">
                {String(indice + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{funcion.titulo}</h3>
              <p className="mt-2 leading-relaxed text-muted">{funcion.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
