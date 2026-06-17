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
            Certeza de un trabajo impecable de principio a fin. Especialistas en integración audiovisual y acústica residencial.
          </p>
        </div>

        <div className={styles.linksArea}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Navegación</h4>
            <a href="#inicio" className={styles.link}>Inicio</a>
            <a href="#servicios" className={styles.link}>Servicios</a>
            <a href="#video-reel" className={styles.link}>Video Reel</a>
            <a href="#comparativa" className={styles.link}>Comparativa</a>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Nosotros</h4>
            <a href="#nosotros" className={styles.link}>El Equipo</a>
            <a href="http://wa.link/fy2urg" target="_blank" rel="noopener noreferrer" className={styles.link}>Contacto Directo</a>
            <a href="http://wa.link/fy2urg" target="_blank" rel="noopener noreferrer" className={styles.link}>WhatsApp</a>
          </div>
        </div>

        <div className={styles.bottomArea}>
          <div className={styles.copyright}>
            &copy; {currentYear} SoquiPro. Todos los derechos reservados.
          </div>
          <div className={styles.designer}>
            Diseñado con precisión estética y premium.
          </div>
        </div>
      </div>
    </footer>
  );
}
