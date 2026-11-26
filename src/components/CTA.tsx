"use client";

import { useState } from "react";
import styles from "./CTA.module.css";

export default function CTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Audio Residencial",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", service: "Audio Residencial", message: "" });
    }, 4000);
  };

  const handleWhatsAppRedirect = () => {
    let text = "Hola SoquiPro, me gustaría cotizar un servicio de instalación o soporte con ustedes.";
    if (formData.name || formData.message) {
      text = `Hola SoquiPro, mi nombre es ${formData.name || "un cliente"}.\n• Servicio de interés: ${formData.service}\n• Mensaje: ${formData.message || "Deseo recibir una cotización."}`;
    }
    window.open(`http://wa.link/fy2urg?text=${encodeURIComponent(text)}`, "_blank");
  };


  return (
    <section id="contacto" className={`section-padding ${styles.ctaSection}`}>
      <div className={`${styles.glowRight} glow-orb orb-purple`} />
      
      <div className={`container ${styles.container}`}>
        
        {/* TEAM / NOSOTROS SECTION */}
        <div id="nosotros" className={styles.teamHeader}>
          <span className="badge-purple">El Equipo</span>
          <h2 className={styles.title}>Nuestra Experiencia</h2>
          <p className={styles.description}>
            Un equipo de profesionales dedicados a lograr la perfección acústica y visual en cada instalación.
          </p>
        </div>

        <div className={styles.teamGrid}>
          <div className={styles.memberCard}>
            <div className={styles.memberHeader}>
              <h3 className={styles.memberName}>Bernardo Carrasco</h3>
              <span className={styles.memberRole}>Especialista en Audio y Video Residencial</span>
            </div>
            <p className={styles.memberBio}>
              Con amplia trayectoria en el sector residencial, Bernardo se enfoca en diseñar instalaciones estéticas personalizadas que se adaptan a las necesidades y estilos de cada cliente. Especialista en montaje y ocultamiento de cableado.
            </p>
          </div>

          <div className={styles.memberCard}>
            <div className={styles.memberHeader}>
              <h3 className={styles.memberName}>Diego de la Sota</h3>
              <span className={styles.memberRole}>Ingeniero en Audio</span>
            </div>
            <p className={styles.memberBio}>
              Con una sólida formación técnica y acústica, Diego se encarga del diseño de sonido y de la calibración de equipos de audio ambiental para asegurar la máxima fidelidad acústica en cualquier espacio residencial o comercial.
            </p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className={styles.contactWrapper}>
          <h3 className={styles.formTitle}>Comienza una instalación profesional</h3>
          <p className={styles.formSubtitle}>
            Escríbenos para recibir una asesoría personalizada y cotización sin compromiso.
          </p>

          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <span style={{ fontSize: "3rem" }}>✓</span>
              <h4 style={{ margin: "1rem 0 0.5rem", fontSize: "1.4rem" }}>¡Solicitud Enviada!</h4>
              <p style={{ color: "var(--secondary)" }}>Nos pondremos en contacto contigo a la brevedad.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="name">Nombre</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Tu nombre completo"
                  className="input-premium"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="email">Correo Electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="ejemplo@correo.com"
                  className="input-premium"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="service">Servicio de Interés</label>
                <select
                  id="service"
                  name="service"
                  className={styles.select}
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="Audio Residencial">Audio Residencial / Ambiental</option>
                  <option value="Soportes de TV">Soportes e Integración de Pantallas</option>
                  <option value="Calibración Pro">Configuración y Calibración Acústica</option>
                  <option value="Proyecto Completo">Proyecto Audiovisual Completo</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="message">Detalles del Proyecto</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Cuéntanos un poco sobre tu espacio y lo que deseas instalar..."
                  className={`${styles.textarea} input-premium`}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.buttonGroup}>
                <button type="submit" className={styles.submitBtn}>
                  Enviar Solicitud
                </button>
                <button
                  type="button"
                  className={styles.whatsappBtn}
                  onClick={handleWhatsAppRedirect}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 1.981 14.113.957 11.481.957 6.05.957 1.625 5.328 1.622 10.757c-.001 1.674.452 3.307 1.311 4.7l-.955 3.486 3.582-.929zM17.886 14.71c-.328-.164-1.944-.959-2.244-1.069-.3-.11-.519-.164-.737.164-.219.328-.847 1.069-1.039 1.288-.192.219-.384.247-.712.082-.328-.164-1.386-.511-2.64-1.63-1.018-.908-1.705-2.03-1.905-2.373-.2-.343-.021-.529.143-.693.148-.147.328-.384.493-.575.164-.192.219-.328.328-.547.11-.219.055-.411-.027-.575-.082-.164-.737-1.78-.999-2.409-.255-.618-.514-.534-.707-.544-.183-.009-.393-.01-.602-.01-.21 0-.547.079-.833.393-.286.314-1.092 1.069-1.092 2.607 0 1.538 1.119 3.023 1.274 3.228.155.205 2.19 3.344 5.305 4.693.74.32 1.318.51 1.77.653.743.236 1.419.203 1.953.123.595-.089 1.944-.795 2.218-1.562.274-.767.274-1.424.192-1.562-.082-.137-.3-.219-.628-.383z" />
                  </svg>
                  Cotizar por WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
