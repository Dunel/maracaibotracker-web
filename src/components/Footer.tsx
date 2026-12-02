import Logo from "./Logo";
import { empresa, whatsappUrl } from "@/data/site";

export default function Footer() {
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
          <a href="#funciones" className="hover:text-foreground">Funciones</a>
          <a href="#planes" className="hover:text-foreground">Planes</a>
          <a href="#nosotros" className="hover:text-foreground">Quiénes somos</a>
          <a href="#soporte" className="hover:text-foreground">Soporte</a>
          <a href={whatsappUrl()} className="hover:text-foreground">WhatsApp {empresa.whatsappVisible}</a>
        </nav>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted">
        © 2026 {empresa.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
