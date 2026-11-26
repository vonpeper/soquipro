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
  title: "SoquiPro | Instalación de Pantallas y Soportes para TV en Metepec y Toluca • Audio Residencial",
  description:
    "Especialistas en instalación profesional de pantallas para TV, venta de soportes de uso rudo y diseño de audio residencial en Metepec, Toluca y Estado de México. Muros de tablaroca y concreto, alineación láser y fijación estructural garantizada. #NoHayMargenDeError",
  keywords: [
    "instalacion de pantallas metepec",
    "instalacion de soportes para tv metepec",
    "soportes para tv metepec",
    "soportes para tv toluca",
    "audio residencial metepec",
    "audio residencial toluca",
    "venta de soportes para tv metepec",
    "venta de soportes para tv toluca",
    "instalador de pantallas metepec",
    "instalacion de pantallas en tablaroca metepec",
    "montaje de television en pared toluca",
    "soportes articulados uso rudo",
    "barras de sonido y teatro en casa metepec",
    "calibracion de audio y pantallas estado de mexico",
    "SoquiPro",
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
    title: "SoquiPro | Instalación Profesional de Pantallas y Audio Residencial en Metepec",
    description:
      "Venta de soportes para TV de uso rudo, instalación certificada en tablaroca o concreto y audio residencial en Metepec, Toluca y Estado de México. #NoHayMargenDeError",
    url: "https://soquipro.com",
    siteName: "SoquiPro",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "https://soquipro.com/og-logo.jpg",
        secureUrl: "https://soquipro.com/og-logo.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Logo Oficial SoquiPro - Instalación de Pantallas y Audio Residencial en Metepec",
      },
      {
        url: "https://soquipro.com/og-logo-square.jpg",
        secureUrl: "https://soquipro.com/og-logo-square.jpg",
        width: 600,
        height: 600,
        type: "image/jpeg",
        alt: "Logo Oficial SoquiPro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoquiPro | Instalación de Pantallas y Audio Residencial en Metepec",
    description:
      "Soportes para TV de uso rudo e instalación garantizada en tablaroca y concreto en Metepec y Toluca. #NoHayMargenDeError",
    images: ["https://soquipro.com/og-logo.jpg"],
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
  // Schema.org JSON-LD structured data for Google Local Business & Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://soquipro.com/#business",
        name: "SoquiPro",
        url: "https://soquipro.com",
        logo: "https://soquipro.com/og-logo.jpg",
        image: "https://soquipro.com/og-logo.jpg",
        description:
          "Especialistas en venta e instalación profesional de soportes para pantallas de televisión en muros de tablaroca y concreto, y diseño de audio ambiental y residencial en Metepec, Toluca y Estado de México.",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Metepec",
          addressRegion: "Estado de México",
          addressCountry: "MX",
          postalCode: "52140"
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 19.2564,
          longitude: -99.6048
        },
        areaServed: [
          { "@type": "City", name: "Metepec" },
          { "@type": "City", name: "Toluca" },
          { "@type": "City", name: "Lerma" },
          { "@type": "City", name: "San Mateo Atenco" },
          { "@type": "City", name: "Calimaya" },
          { "@type": "City", name: "Zinacantepec" },
          { "@type": "City", name: "Huixquilucan" },
          { "@type": "City", name: "Santa Fe" },
          { "@type": "State", name: "Estado de México" },
          { "@type": "City", name: "Ciudad de México" }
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
          name: "Servicios de Instalación de Pantallas y Audio Residencial",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Instalación Profesional de Pantallas y Soportes para TV en Metepec",
                description:
                  "Montaje técnico de televisores OLED, QLED y LED en tablaroca y concreto con alineación láser milimétrica y fijación estructural certificada.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Venta de Soportes para TV de Grado Industrial",
                description:
                  "Soportes de brazo doble articulado, fijos ultra-slim e inclinables antirreflejo para pantallas de 32 a más de 100 pulgadas.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Diseño e Instalación de Audio Residencial y Comercial",
                description:
                  "Instalación de barras de sonido, sistemas multizona en plafón y calibración acústica para casas y terrazas en Metepec y Toluca.",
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
        {/* WhatsApp & Social Media Preview Tags */}
        <meta property="og:title" content="SoquiPro | Instalación de Pantallas y Audio Residencial en Metepec" />
        <meta property="og:description" content="Instalación profesional de pantallas y audio residencial en Metepec y Toluca. Soportes de uso rudo certificados." />
        <meta property="og:image" content="https://soquipro.com/og-logo.jpg" />
        <meta property="og:image:secure_url" content="https://soquipro.com/og-logo.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Logo Oficial SoquiPro" />
        <link rel="image_src" href="https://soquipro.com/og-logo.jpg" />
        <meta itemProp="image" content="https://soquipro.com/og-logo.jpg" />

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
