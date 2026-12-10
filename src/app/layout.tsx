import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { empresa } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const titulo = "Maracaibo Tracker | Rastreo GPS en Maracaibo";
const descripcion =
  "Ubica carros, motos y personas en tiempo real con GPS. Planes de suscripción y dispositivos para empresas y particulares en Maracaibo, Venezuela.";
const imagen = {
  url: "/image/header.png",
  alt: "Maracaibo Tracker, rastreo GPS en Maracaibo",
};

export const metadata: Metadata = {
  metadataBase: new URL(empresa.url),
  title: titulo,
  description: descripcion,
  applicationName: empresa.nombre,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: titulo,
    description:
      "Rastreo GPS en tiempo real para carros, motos y personas. Planes desde $3 al mes.",
    url: "/",
    siteName: empresa.nombre,
    locale: "es_VE",
    type: "website",
    images: [imagen],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
    images: [imagen.url],
  },
};

const scriptTema = `(function(){try{var t=localStorage.getItem('tema');var o=t==='oscuro'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(o)document.documentElement.classList.add('dark');}catch(e){}})();`;

const scriptAnalitica = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="tema" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: scriptAnalitica }}
        />
        <Script
          id="gtm"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W22H8SQW"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
