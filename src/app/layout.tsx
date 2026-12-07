import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maracaibo Tracker | Rastreo GPS en Maracaibo",
  description:
    "Ubica carros, motos y personas en tiempo real con GPS. Planes de suscripción y dispositivos para empresas y particulares en Maracaibo, Venezuela.",
  openGraph: {
    title: "Maracaibo Tracker | Rastreo GPS en Maracaibo",
    description:
      "Rastreo GPS en tiempo real para carros, motos y personas. Planes desde $3 al mes.",
    locale: "es_VE",
    type: "website",
  },
};

const scriptTema = `(function(){try{var t=localStorage.getItem('tema');var o=t==='oscuro'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(o)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="tema" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
