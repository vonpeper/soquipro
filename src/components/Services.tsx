import Image from "next/image";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="servicios" className={`section-padding ${styles.servicesSection}`}>
      <div className={`container ${styles.container}`}>
        
        {/* Ambient grid background detail */}
        <div style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "200px",
          height: "200px",
          border: "1px dashed rgba(139, 92, 246, 0.1)",
          borderRadius: "50%",
          pointerEvents: "none"
        }} />

        <div className={styles.header}>
          <span className="badge-purple">Servicios Profesionales en Metepec &amp; Toluca</span>
          <h2 className={styles.title}>Instalación de Pantallas y Audio Residencial</h2>
          <p className={styles.description}>
            Integramos tecnología visual y acústica de alta gama en residencias, departamentos y comercios de Metepec y el Estado de México. Máxima seguridad estructural y acabados impecables sin cables visibles.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className={styles.bentoGrid}>
          
          {/* Card 1: Main Installation (Span 2x2) */}
          <div className={`${styles.card} ${styles.span_2x2}`}>
            <div className={styles.mainCardContent}>
              <div className={styles.mainImageWrapper}>
                <Image
                  src="/mounted_tv.png"
                  alt="Instalación de Pantalla SoquiPro"
                  fill
                  className={styles.image}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* SVG Decorator - Aspect Ratio Grid */}
                <svg className={styles.svgDecorator} width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="10" width="140" height="100" rx="8" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="80" y1="10" x2="80" y2="110" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="10" y1="60" x2="150" y2="60" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="80" cy="60" r="15" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1.5" />
                </svg>
              </div>
              <div className={styles.mainText}>
                <h3 className={styles.cardTitle}>Montaje Profesional de TV</h3>
                <p className={styles.cardDescription}>
                  Colocamos pantallas de cualquier formato y peso (OLED, QLED, MiniLED) en muros de concreto, tablaroca, madera o piedra con nivelación milimétrica láser y total seguridad.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Hidden Cables (Span 2x1) */}
          <div className={`${styles.card} ${styles.span_2x1}`}>
            <div className={styles.textCardContent}>
              <div>
                <div className={styles.cardTitleWithIcon}>
                  <span className={styles.iconWrapper}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" />
                      <path d="M6 21a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3z" />
                    </svg>
                  </span>
                  Cableado Oculto
                </div>
                <p className={styles.cardDescription}>
                  Hacemos desaparecer por completo los molestos cables de alimentación, HDMI, antenas y red, ruteándolos de forma estética por dentro del muro o en canalización premium oculta.
                </p>
              </div>
              
              <span className={styles.cardFooterText}>Estética 100% Limpia</span>
              
              {/* SVG Hiding cable decorator */}
              <svg className={styles.svgDecorator} width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 20 H100 V100 H20 Z" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1.5" />
                <path d="M50 20 V100" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="2" strokeDasharray="5 5" />
                <circle cx="50" cy="50" r="8" fill="var(--purple)" />
                <path d="M50 50 Q70 65, 90 65" stroke="var(--purple)" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </div>

          {/* Card 3: Laser level (Span 1x1) */}
          <div className={`${styles.card} ${styles.span_1x1}`}>
            <div className={styles.textCardContent}>
              <div>
                <div className={styles.cardTitleWithIcon}>
                  <span className={styles.iconWrapper}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="2" x2="12" y2="22" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                  </span>
                  Alineación Láser
                </div>
                <p className={styles.cardDescription}>
                  Garantizamos que tu pantalla quede milimétricamente nivelada y a la altura visual de descanso recomendada.
                </p>
              </div>
              <span className={styles.cardFooterText}>Precisión Láser</span>
            </div>
          </div>

          {/* Card 4: Certified brackets (Span 1x1) */}
          <div className={`${styles.card} ${styles.span_1x1}`}>
            <div className={styles.textCardContent}>
              <div>
                <div className={styles.cardTitleWithIcon}>
                  <span className={styles.iconWrapper}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 17v-5h6v5" />
                      <path d="M12 12V7" />
                    </svg>
                  </span>
                  Soportes
                </div>
                <p className={styles.cardDescription}>
                  Soportes fijos, inclinables o articulados de alta resistencia. Anclajes seguros adecuados para cada muro.
                </p>
              </div>
              <span className={styles.cardFooterText}>Hasta 100 kg</span>
            </div>
          </div>

          {/* Card 5: Audio Residencial (Span 2x1) */}
          <div className={`${styles.card} ${styles.span_2x1}`}>
            <div className={styles.textCardContent}>
              <div>
                <div className={styles.cardTitleWithIcon}>
                  <span className={styles.iconWrapper}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="22" />
                    </svg>
                  </span>
                  Audio Residencial &amp; Acústica
                </div>
                <p className={styles.cardDescription}>
                  Diseño e instalación de sistemas de audio ambiental y residencial multizona en Metepec y Toluca. Integramos barras de sonido (Sonos, Bose, JBL) bajo la pantalla y altavoces empotrados en plafón para salas y terrazas.
                </p>
              </div>
              
              <span className={styles.cardFooterText}>Sonido de Alta Fidelidad</span>
              
              {/* SVG Sound waves decorator */}
              <svg className={styles.svgDecorator} width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="90" cy="90" r="20" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1.5" />
                <circle cx="90" cy="90" r="40" stroke="rgba(139, 92, 246, 0.1)" strokeWidth="1.5" />
                <circle cx="90" cy="90" r="60" stroke="rgba(139, 92, 246, 0.05)" strokeWidth="1.5" />
                <path d="M85 85 L95 95" stroke="var(--purple)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Card 6: Calibration & Setup (Span 2x1) */}
          <div className={`${styles.card} ${styles.span_2x1}`}>
            <div className={styles.mainCardContent} style={{ flexDirection: "row", height: "100%" }}>
              <div className={styles.textCardContent} style={{ flexGrow: 1, width: "60%" }}>
                <div>
                  <h3 className={styles.cardTitle}>Calibración &amp; Configuración</h3>
                  <p className={styles.cardDescription}>
                    Calibramos el color, brillo y contraste de tu pantalla y configuramos tus receptores AV y dispositivos streaming (Apple TV, Roku, consolas) para la mejor experiencia.
                  </p>
                </div>
                <span className={styles.cardFooterText}>Listo Para Disfrutar</span>
              </div>
              <div className={styles.mainImageWrapper} style={{ width: "40%", height: "100%", minHeight: "auto" }}>
                <Image
                  src="/av_receiver.png"
                  alt="Calibración SoquiPro"
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
