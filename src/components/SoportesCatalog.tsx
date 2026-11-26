import styles from "./SoportesCatalog.module.css";

interface SoporteItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  benefits: string[];
  featured?: boolean;
  whatsappMessage: string;
}

const soportesData: SoporteItem[] = [
  {
    id: "articulado-doble",
    badge: "Más Solicitado • Heavy Duty",
    title: "Soporte Articulado de Brazo Doble",
    subtitle: "Giro de 180° y extensión telescópica de 65 cm",
    description: "Construido en acero laminado de máxima resistencia. Permite girar la pantalla hacia cualquier ángulo de la habitación sin perder rigidez ni nivelación.",
    specs: ["50\" a 100\"+", "Hasta 100 kg", "VESA 200x200 a 800x600", "Extensión 65 cm"],
    benefits: [
      "Doble brazo reforzado anti-caída",
      "Giro suave y ajuste de inclinación ±15°",
      "Permite conectar cables fácilmente por detrás",
      "Ideal para salas de estar, esquinas y terrazas"
    ],
    featured: true,
    whatsappMessage: "Hola SoquiPro, me interesa cotizar el Soporte Articulado de Brazo Doble con instalación."
  },
  {
    id: "fijo-ultraslim",
    badge: "Efecto Cuadro Minimalista",
    title: "Soporte Fijo Ultra-Slim",
    subtitle: "A solo 2.2 cm de distancia del muro",
    description: "El soporte perfecto para una apariencia de galería de arte. Mantiene la televisión completamente pegada al muro con máxima discreción visual.",
    specs: ["32\" a 85\"", "Hasta 65 kg", "VESA 100x100 a 600x400", "Perfil 2.2 cm"],
    benefits: [
      "Perfil ultra delgado estético",
      "Bloqueo de seguridad con liberación rápida",
      "Placa de montaje ancha para repartir la carga",
      "Alineación con nivel láser incluida"
    ],
    whatsappMessage: "Hola SoquiPro, me interesa cotizar el Soporte Fijo Ultra-Slim con instalación."
  },
  {
    id: "inclinable-antirreflejo",
    badge: "Ideal para Recámaras",
    title: "Soporte Inclinable Antirreflejo",
    subtitle: "Inclinación ergonómica de 0° a 15° hacia abajo",
    description: "Diseñado para pantallas colocadas a media o gran altura. Evita la fatiga en el cuello y elimina los molestos reflejos del sol o de lámparas de techo.",
    specs: ["32\" a 90\"", "Hasta 75 kg", "VESA 200x200 a 800x400", "Inclinación ±15°"],
    benefits: [
      "Ángulo de visión perfecto desde la cama o sillón",
      "Elimina reflejos de ventanas frontales",
      "Espacio óptimo para ventilación de la pantalla",
      "Ajuste milimétrico sin herramientas"
    ],
    whatsappMessage: "Hola SoquiPro, me interesa el Soporte Inclinable Antirreflejo con instalación."
  },
  {
    id: "tablaroca-drywall",
    badge: "Especializado • Cero Riesgo",
    title: "Soporte Reforzado para Tablaroca",
    subtitle: "Anclaje directo a perfiles estructurales de acero",
    description: "Instalar en muros ligeros o tablaroca requiere ingeniería. Localizamos los montantes internos y utilizamos taquetes de expansión de alta seguridad certificada.",
    specs: ["32\" a 85\"", "Detección de montantes", "Taquetes Toggle Bolt", "Garantía total"],
    benefits: [
      "Detección electrónica de postes y tuberías ocultas",
      "Distribución de carga para no vencer el panel de yeso",
      "Compatible con brazos fijos o inclinables",
      "Instalación certificada #NoHayMargenDeError"
    ],
    featured: true,
    whatsappMessage: "Hola SoquiPro, tengo muro de Tablaroca y necesito instalación de soporte garantizada."
  },
  {
    id: "techo-comercial",
    badge: "Comercial & Residencial",
    title: "Soporte de Techo Telescópico 360°",
    subtitle: "Rotación total 360° con altura ajustable",
    description: "Solución elegante para cuando las paredes no son una opción. Ideal para restaurantes, terrazas, comercios, gimnasios o salas con ventanales de piso a techo.",
    specs: ["32\" a 75\"", "Hasta 60 kg", "Rotación 360°", "Mástil 70-150 cm"],
    benefits: [
      "Ruteo de cables 100% interno por el mástil",
      "Inclinación ajustable hacia abajo de hasta 25°",
      "Acero electrostático resistente a la intemperie",
      "Fijación en losa o trabe de concreto"
    ],
    whatsappMessage: "Hola SoquiPro, me interesa el Soporte de Techo 360° para un proyecto comercial/residencial."
  },
  {
    id: "audio-soundbar",
    badge: "Integración Audiovisual",
    title: "Soporte para Barras de Sonido",
    subtitle: "Alineación y acoplamiento directo a la TV",
    description: "Coloca tu barra de sonido (Sonos, Bose, JBL, Samsung) justo debajo de la pantalla para que gire o se mueva en perfecta armonía con el televisor.",
    specs: ["Universal", "Hasta 15 kg", "VESA acoplable", "Acero negro mate"],
    benefits: [
      "El sonido siempre se orienta hacia donde miras",
      "Cero cables visibles entre la TV y la barra",
      "Compatible con cualquier soporte de pared",
      "Calibración acústica incluida"
    ],
    whatsappMessage: "Hola SoquiPro, quiero agregar un soporte para Barra de Sonido a mi instalación."
  }
];

export default function SoportesCatalog() {
  const getWhatsAppLink = (message: string) => {
    return `http://wa.link/fy2urg?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="soportes" className={`section-padding ${styles.catalogSection}`}>
      <div className="container">
        
        {/* Header */}
        <div className={styles.header}>
          <span className="badge-purple">Catálogo &amp; Venta Directa</span>
          <h2 className={styles.title}>Soportes para TV de Grado Industrial</h2>
          <p className={styles.description}>
            Fabricados en acero laminado de alta densidad. Te suministramos el soporte exacto y realizamos la instalación profesional con nivelación láser y tornillería certificada.
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {soportesData.map((item) => (
            <div
              key={item.id}
              className={`${styles.card} ${item.featured ? styles.cardFeatured : ""}`}
            >
              <div>
                <span
                  className={`${styles.cardBadge} ${
                    item.featured ? styles.cardBadgeFeatured : ""
                  }`}
                >
                  {item.badge}
                </span>

                <div className={styles.iconWrapper}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                <div className={styles.cardSubtitle}>{item.subtitle}</div>
                <p className={styles.cardText}>{item.description}</p>

                {/* Specs */}
                <div className={styles.specsList}>
                  {item.specs.map((spec, i) => (
                    <span key={i} className={styles.specPill}>
                      <span style={{ color: "var(--purple)", fontWeight: "bold" }}>•</span> {spec}
                    </span>
                  ))}
                </div>

                {/* Benefits */}
                <ul className={styles.benefitsList}>
                  {item.benefits.map((b, i) => (
                    <li key={i} className={styles.benefitItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a
                href={getWhatsAppLink(item.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.ctaBtn} ${item.featured ? styles.ctaBtnFeatured : ""}`}
              >
                <span>Cotizar Soporte + Instalación</span>
                <span className={styles.btnIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Guarantee Bottom Strip */}
        <div className={styles.guaranteeStrip}>
          <div className={styles.guaranteeItem}>
            <div className={styles.guaranteeIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <div className={styles.guaranteeTitle}>Garantía Anticaída</div>
              <div className={styles.guaranteeSub}>Fijación 100% segura y probada</div>
            </div>
          </div>

          <div className={styles.guaranteeItem}>
            <div className={styles.guaranteeIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
            </div>
            <div>
              <div className={styles.guaranteeTitle}>Nivelación Láser</div>
              <div className={styles.guaranteeSub}>Precisión milimétrica digital</div>
            </div>
          </div>

          <div className={styles.guaranteeItem}>
            <div className={styles.guaranteeIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <div>
              <div className={styles.guaranteeTitle}>Tornillería Grado A</div>
              <div className={styles.guaranteeSub}>Taquetes específicos para tu muro</div>
            </div>
          </div>

          <div className={styles.guaranteeItem}>
            <div className={styles.guaranteeIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <div>
              <div className={styles.guaranteeTitle}>Cableado Oculto</div>
              <div className={styles.guaranteeSub}>Sin cables colgando ni desorden</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
