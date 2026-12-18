import { empresa, whatsappUrl } from "@/data/site";

const preguntas = [
  {
    pregunta: "¿Cómo contrato un plan?",
    respuesta:
      "Elige el plan en la sección de planes y pulsa \"Contratar\". Se abrirá una conversación de WhatsApp con el plan seleccionado para que te ayudemos a completar la contratación.",
  },
  {
    pregunta: "¿Puedo rastrear carros, motos y personas?",
    respuesta:
      "Sí. Maracaibo Tracker permite ubicar carros, motos y personas en tiempo real, según el dispositivo y el plan que elijas.",
  },
  {
    pregunta: "¿Cómo renuevo mi suscripción?",
    respuesta:
      "Escríbenos por WhatsApp o por correo y te indicamos los pasos para renovar tu suscripción sin interrupciones.",
  },
  {
    pregunta: "¿Qué datos recogen y cómo los protegen?",
    respuesta:
      "Solo recogemos los datos necesarios para prestar el servicio. No compartimos tus datos con terceros y las transferencias se realizan por conexión cifrada. Puedes consultar todos los detalles en nuestra política de privacidad.",
  },
  {
    pregunta: "¿Cómo contacto con soporte?",
    respuesta: `Puedes escribirnos por WhatsApp al ${empresa.whatsappVisible} o por correo a ${empresa.correo}.`,
  },
];

export default function Preguntas() {
  return (
    <section id="preguntas" className="scroll-mt-20 border-t border-border bg-surface py-20">
      <div className="mx-auto max-w-3xl px-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-gold">Preguntas frecuentes</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">¿Tienes alguna duda?</h2>

        <div className="mt-10 divide-y divide-border">
          {preguntas.map((item) => (
            <details key={item.pregunta} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {item.pregunta}
                <span aria-hidden="true" className="text-xl text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{item.respuesta}</p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-muted">
          ¿No encuentras lo que buscas?{" "}
          <a href={whatsappUrl("Hola, tengo una pregunta sobre Maracaibo Tracker")} className="font-medium text-brand-navy underline dark:text-foreground">
            Escríbenos por WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
