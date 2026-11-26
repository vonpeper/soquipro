import styles from "./Comparison.module.css";

const comparisonRows = [
  {
    feature: "Humedad y Muro",
    pro: "Estudio previo de tuberías ocultas y tipo de muro para evitar accidentes de perforación.",
    standard: "Perforación directa a ojo, arriesgando dañar tubos de agua, gas o electricidad."
  },
  {
    feature: "Ocultar Cables",
    pro: "Ruteo y ocultamiento estético de cables de alimentación y HDMI con materiales retardantes de fuego.",
    standard: "Cables colgando, canaletas visibles y despegadas, o cables inseguros dentro del muro."
  },
  {
    feature: "Nivelación",
    pro: "Uso de niveladores láser industriales. Altura exacta basada en la ergonomía de tu asiento.",
    standard: "Nivelado de mano básico o a pulso, dejando la pantalla inclinada o muy alta."
  },
  {
    feature: "Anclaje y Peso",
    pro: "Soportes certificados y taquetes específicos de alta resistencia según el material del muro.",
    standard: "Taquetes genéricos que no expanden bien, con alto riesgo de caída a mediano plazo."
  },
  {
    feature: "Integración",
    pro: "Conexión perfecta con barras de sonido, Apple TV, consolas y calibración de color.",
    standard: "Te dejan la pantalla colgada pero desconectada y sin optimizar la imagen."
  }
];

export default function Comparison() {
  return (
    <section id="comparativa" className={`section-padding ${styles.comparisonSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className="badge-purple">Diferencia de Calidad</span>
          <h2 className={styles.title}>¿Por qué elegir SoquiPro?</h2>
          <p className={styles.description}>
            Compara nuestro proceso de instalación técnica de pantallas contra un servicio común. En cada pantalla, nos aseguramos de que no haya margen de error.
          </p>
        </div>

        <div className={styles.comparisonWrapper}>
          <div className={styles.gridHeader}>
            <div className={styles.colTitle}>Aspecto Técnico</div>
            <div className={`${styles.colTitle} ${styles.proCol}`}>Instalación SoquiPro</div>
            <div className={`${styles.colTitle} ${styles.standardCol}`}>Instalación Estándar</div>
          </div>

          {comparisonRows.map((row, index) => (
            <div key={index} className={styles.row}>
              <div className={styles.featureName}>{row.feature}</div>
              <div className={styles.proCell}>
                <span className={styles.checkIcon}>✓</span>
                <span>{row.pro}</span>
              </div>
              <div className={styles.standardCell}>
                <span className={styles.crossIcon}>✗</span>
                <span>{row.standard}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.callout}>
          <p className={styles.calloutText}>
            #NoHayMargenDeError — Experiencia técnica en el cuidado de tus equipos y tus espacios.
          </p>
        </div>
      </div>
    </section>
  );
}
