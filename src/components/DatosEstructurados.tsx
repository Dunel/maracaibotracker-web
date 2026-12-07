import { empresa, whatsappUrl } from "@/data/site";
import { dispositivos, suscripciones } from "@/data/planes";

const organizacionId = `${empresa.url}/#organizacion`;

const datos = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizacionId,
      name: empresa.nombre,
      url: empresa.url,
      logo: `${empresa.url}/image/logo.png`,
      telephone: `+${empresa.whatsapp}`,
      areaServed: {
        "@type": "City",
        name: "Maracaibo",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${empresa.whatsapp}`,
        contactType: "customer service",
        availableLanguage: "Spanish",
        url: whatsappUrl(),
      },
    },
    {
      "@type": "WebSite",
      name: empresa.nombre,
      url: empresa.url,
      inLanguage: "es",
    },
    {
      "@type": "Service",
      name: "Rastreo GPS en tiempo real",
      description:
        "Ubicación en tiempo real de carros, motos y personas con dispositivos GPS, desde el celular.",
      provider: { "@id": organizacionId },
      areaServed: {
        "@type": "City",
        name: "Maracaibo",
      },
      offers: [...suscripciones, ...dispositivos].map((plan) => ({
        "@type": "Offer",
        name: plan.nombre,
        price: plan.precio,
        priceCurrency: "USD",
        description: plan.nota ?? plan.periodo,
        availability: "https://schema.org/InStock",
        url: empresa.url,
      })),
    },
  ],
};

export default function DatosEstructurados() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
