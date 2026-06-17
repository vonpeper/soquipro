import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoquiPro | Audio Residencial e Instalación Profesional de Pantallas",
  description: "Diseño e instalación de sistemas de audio ambiental, residencial y comercial, e integración estética de televisores y pantallas con cableado oculto. #NoHayMargenDeError",
  keywords: ["SoquiPro", "instalación de tv", "audio residencial", "audio ambiental", "soportes de tv", "cableado oculto", "Bernardo Carrasco", "Diego de la Sota", "audio comercial", "sonido profesional"],
  authors: [{ name: "SoquiPro" }],
  openGraph: {
    title: "SoquiPro | Audio Residencial e Instalación Profesional de Pantallas",
    description: "Diseño e instalación de sistemas de audio ambiental e integración estética de televisores con cableado oculto. #NoHayMargenDeError",
    type: "website",
    locale: "es_MX",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}

