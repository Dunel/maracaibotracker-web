import Logo from "./Logo";
import { empresa, whatsappUrl } from "@/data/site";

export default function Footer({ prefijo = "" }: { prefijo?: string }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Logo className="h-12 w-auto" />
          <div>
            <p className="font-bold">{empresa.nombre}</p>
            <p className="text-sm text-muted">{empresa.ciudad}</p>
          </div>
        </div>

        <nav aria-label="Pie de página" className="flex flex-wrap gap-6 text-sm font-medium text-muted">
          <a href={`${prefijo}#funciones`} className="hover:text-foreground">Funciones</a>
          <a href={`${prefijo}#planes`} className="hover:text-foreground">Planes</a>
          <a href={`${prefijo}#nosotros`} className="hover:text-foreground">Quiénes somos</a>
          <a href={`${prefijo}#soporte`} className="hover:text-foreground">Soporte</a>
          <a href={`${prefijo}#preguntas`} className="hover:text-foreground">Preguntas</a>
          <a href={whatsappUrl()} className="hover:text-foreground">WhatsApp {empresa.whatsappVisible}</a>
          <a href={`mailto:${empresa.correo}`} className="hover:text-foreground">{empresa.correo}</a>
          <a href="/privacidad" className="hover:text-foreground">Política de privacidad</a>
        </nav>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted">
        © 2026 {empresa.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
