import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logoArea}>
          <div className={styles.logo}>
            SOQUIPRO<span className={styles.logoDot}>.</span>
          </div>
          <p className={styles.slogan}>
            Certeza de un trabajo impecable de principio a fin. Venta e instalación profesional de soportes para pantallas, cableado 100% oculto y audio residencial en Metepec, Toluca y Estado de México.
          </p>
          <div style={{ marginTop: "1rem", fontWeight: 700, fontSize: "0.9rem", color: "var(--purple-dark)" }}>
            #NoHayMargenDeError
          </div>
        </div>

        <div className={styles.linksArea}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Navegación</h4>
            <a href="#inicio" className={styles.link}>Inicio</a>
            <a href="#soportes" className={styles.link}>Soportes para TV</a>
            <a href="#calculador" className={styles.link}>Calculador Técnico</a>
            <a href="#servicios" className={styles.link}>Servicios</a>
            <a href="#comparativa" className={styles.link}>Comparativa</a>
            <a href="#faq" className={styles.link}>Preguntas Frecuentes</a>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Especialidades</h4>
            <a href="#soportes" className={styles.link}>Soportes Articulados</a>
            <a href="#soportes" className={styles.link}>Instalación en Tablaroca</a>
            <a href="#servicios" className={styles.link}>Cableado 100% Oculto</a>
            <a href="#servicios" className={styles.link}>Audio Residencial</a>
            <a href="#nosotros" className={styles.link}>El Equipo (Bernardo &amp; Diego)</a>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Atención</h4>
            <a
              href="http://wa.link/fy2urg?text=Hola%20SoquiPro%2C%20quiero%20cotizar%20un%20soporte%20e%20instalaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              style={{ color: "#10b981", fontWeight: 600 }}
            >
              💬 WhatsApp Directo
            </a>
            <a href="#contacto" className={styles.link}>Cotizar por WhatsApp</a>
            <span className={styles.link} style={{ opacity: 0.85, fontSize: "0.85rem", color: "var(--purple-dark)", fontWeight: 600 }}>
              📍 Metepec, Toluca &amp; Edo. Méx.
            </span>
            <span className={styles.link} style={{ opacity: 0.7, fontSize: "0.85rem" }}>
              Lunes a Sábado: 8:00 - 20:00
            </span>
          </div>
        </div>

        <div className={styles.bottomArea}>
          <div className={styles.copyright}>
            &copy; {currentYear} SoquiPro. Todos los derechos reservados.
          </div>
          <div className={styles.designer}>
            Instalaciones Extraordinarias • #NoHayMargenDeError
          </div>
        </div>
      </div>
    </footer>
  );
}
