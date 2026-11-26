import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { faqsData } from "@/data/faqs";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#8b5cf6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://soquipro.com"),
  title: "SoquiPro | Venta e Instalación de Soportes para TV y Cableado Oculto",
  description:
    "Venta e instalación profesional de soportes para TV en cualquier muro (concreto y tablaroca). Soportes fijos, inclinables y articulados con cableado 100% oculto, alineación láser y audio residencial. #NoHayMargenDeError",
  keywords: [
    "instalación de soportes para tv",
    "venta de soportes para tv",
    "soportes para tv",
    "soportes articulados para tv",
    "instalacion de tv tablaroca",
    "cableado oculto tv",
    "montaje de television en pared",
    "soportes para tv 65 75 85",
    "instalacion de pantallas cdmx",
    "SoquiPro",
    "audio residencial",
    "Bernardo Carrasco",
    "Diego de la Sota",
    "NoHayMargenDeError"
  ],
  authors: [{ name: "SoquiPro" }],
  creator: "SoquiPro",
  publisher: "SoquiPro",
  alternates: {
    canonical: "https://soquipro.com",
  },
  openGraph: {
    title: "SoquiPro | Venta e Instalación de Soportes para TV y Cableado Oculto",
    description:
      "Venta e instalación profesional de soportes para TV de cualquier tamaño y muro. Soportes articulados, fijos y para tablaroca con cableado 100% oculto. #NoHayMargenDeError",
    url: "https://soquipro.com",
    siteName: "SoquiPro",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "https://soquipro.com/og-logo.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Logo Oficial SoquiPro - Venta e Instalación de Soportes para TV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoquiPro | Venta e Instalación de Soportes para TV",
    description:
      "Soportes para TV de uso rudo e instalación garantizada en tablaroca y concreto con cableado oculto. #NoHayMargenDeError",
    images: ["https://soquipro.com/og-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org JSON-LD structured data for Google Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://soquipro.com/#business",
        name: "SoquiPro",
        url: "https://soquipro.com",
        logo: "https://soquipro.com/og-logo.png",
        image: "https://soquipro.com/og-logo.png",
        description:
          "Especialistas en venta e instalación técnica de soportes para pantallas de televisión, cableado oculto en muros de tablaroca y concreto, y diseño de audio ambiental residencial.",
        priceRange: "$$",
        areaServed: [
          {
            "@type": "City",
            name: "Ciudad de México",
          },
          {
            "@type": "State",
            name: "Área Metropolitana",
          },
        ],
        founder: [
          {
            "@type": "Person",
            name: "Bernardo Carrasco",
            jobTitle: "Especialista en Audio y Video Residencial",
          },
          {
            "@type": "Person",
            name: "Diego de la Sota",
            jobTitle: "Ingeniero en Audio y Acústica",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soportes para TV e Instalación",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Instalación de Soportes para TV con Cableado Oculto",
                description:
                  "Montaje profesional de pantallas en tablaroca y concreto con alineación láser y ocultamiento total de cables.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Soporte Articulado de Brazo Doble Heavy-Duty",
                description:
                  "Soporte de acero laminado para pantallas de 50 a 100 pulgadas, giro de 180 grados y carga hasta 100 kg.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Soporte Fijo Ultra-Slim",
                description:
                  "Soporte minimalista pegado a 2.2 cm del muro para efecto cuadro.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://soquipro.com/#faq",
        mainEntity: faqsData.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>{children}</body>
    </html>
  );
}
