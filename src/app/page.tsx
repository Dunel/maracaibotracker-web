import DatosEstructurados from "@/components/DatosEstructurados";
import Footer from "@/components/Footer";
import Funciones from "@/components/Funciones";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Planes from "@/components/Planes";
import Preguntas from "@/components/Preguntas";
import QuienesSomos from "@/components/QuienesSomos";
import Soporte from "@/components/Soporte";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <DatosEstructurados />
      <Header />
      <main className="flex-1">
        <Hero />
        <Funciones />
        <Planes />
        <QuienesSomos />
        <Soporte />
        <Preguntas />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
