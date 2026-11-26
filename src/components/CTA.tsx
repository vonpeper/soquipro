"use client";

import { useState } from "react";
import styles from "./CTA.module.css";

const SERVICES = [
  "Soporte Articulado / Móvil para TV",
  "Soporte Fijo / Inclinable Slim",
  "Instalación en Muro de Tablaroca / Yeso",
  "Ocultamiento Profesional de Cables",
  "Sistema de Audio / Barras de Sonido",
  "Proyecto Audiovisual Completo"
];

export default function CTA() {
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const handleWhatsAppClick = () => {
    let message = `¡Hola SoquiPro! Me interesa cotizar una instalación profesional:`;
    message += `\n• Servicio: ${selectedService}`;
    if (name.trim()) {
      message += `\n• Mi nombre: ${name.trim()}`;
    }
    if (details.trim()) {
      message += `\n• Detalles / Ubicación: ${details.trim()}`;
    }
    message += `\n\n¿Tienen disponibilidad para asesorarme y agendar en Metepec, Toluca o alrededores?`;

    const encoded = encodeURIComponent(message);
    window.open(`http://wa.link/fy2urg?text=${encoded}`, "_blank");
  };

  return (
    <section id="contacto" className={`section-padding ${styles.ctaSection}`}>
      <div className={`${styles.glowRight} glow-orb orb-purple`} />
      
      <div className={`container ${styles.container}`}>
        
        {/* TEAM / NOSOTROS SECTION */}
        <div id="nosotros" className={styles.teamHeader}>
          <span className="badge-purple">El Equipo Especialista</span>
          <h2 className={styles.title}>Nuestra Experiencia</h2>
          <p className={styles.description}>
            Profesionales técnicos certificados con más de 12 años dedicados a la máxima seguridad estructural y estética audiovisual.
          </p>
        </div>

        <div className={styles.teamGrid}>
          <div className={styles.memberCard}>
            <div className={styles.memberHeader}>
              <h3 className={styles.memberName}>Bernardo Carrasco</h3>
              <span className={styles.memberRole}>Especialista en Audio y Video Residencial</span>
            </div>
            <p className={styles.memberBio}>
              Con amplia trayectoria en el sector residencial premium, Bernardo lidera el diseño e instalación estética personalizada adaptada al diseño interior y resistencia de cada muro.
            </p>
            <span className={styles.memberBadge}>✓ Instalador Certificado</span>
          </div>

          <div className={styles.memberCard}>
            <div className={styles.memberHeader}>
              <h3 className={styles.memberName}>Diego de la Sota</h3>
              <span className={styles.memberRole}>Ingeniero en Audio y Acústica</span>
            </div>
            <p className={styles.memberBio}>
              Especialista en ingeniería acústica y calibración de salas multimedia. Asegura la integración armónica entre tu pantalla y sistema de audio para una experiencia cinematográfica real.
            </p>
            <span className={styles.memberBadge}>✓ Especialista en Calibración</span>
          </div>
        </div>

        {/* DIRECT WHATSAPP HUB */}
        <div className={styles.contactWrapper}>
          <div className={styles.hubHeader}>
            <span className={styles.hubBadge}>Atención Inmediata</span>
            <h3 className={styles.formTitle}>Cotiza tu Instalación en Segundos</h3>
            <p className={styles.formSubtitle}>
              Atención directa en Metepec, Toluca y Valle de Toluca. Selecciona tu servicio y chatea directamente con nuestros técnicos por WhatsApp.
            </p>
          </div>

          {/* Service Selector */}
          <div className={styles.servicesSelection}>
            <span className={styles.selectionLabel}>1. ¿Qué servicio necesitas?</span>
            <div className={styles.pillsGrid}>
              {SERVICES.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`${styles.servicePill} ${selectedService === srv ? styles.servicePillActive : ""}`}
                >
                  <span>{selectedService === srv ? "✓" : "○"}</span>
                  <span>{srv}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Optional Details */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="cta-name">
              2. Tu Nombre (opcional)
            </label>
            <input
              id="cta-name"
              type="text"
              placeholder="Ej. Carlos Martínez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.textInput}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="cta-details">
              3. Medida de TV, tipo de muro o ubicación (opcional)
            </label>
            <input
              id="cta-details"
              type="text"
              placeholder="Ej. TV de 65 pulgadas en Metepec (Tablaroca / Concreto)"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className={styles.textInput}
            />
          </div>

          {/* Primary Action Button */}
          <button
            type="button"
            className={styles.primaryWaBtn}
            onClick={handleWhatsAppClick}
            aria-label="Abrir WhatsApp para cotizar servicio"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 1.981 14.113.957 11.481.957 6.05.957 1.625 5.328 1.622 10.757c-.001 1.674.452 3.307 1.311 4.7l-.955 3.486 3.582-.929zM17.886 14.71c-.328-.164-1.944-.959-2.244-1.069-.3-.11-.519-.164-.737.164-.219.328-.847 1.069-1.039 1.288-.192.219-.384.247-.712.082-.328-.164-1.386-.511-2.64-1.63-1.018-.908-1.705-2.03-1.905-2.373-.2-.343-.021-.529.143-.693.148-.147.328-.384.493-.575.164-.192.219-.328.328-.547.11-.219.055-.411-.027-.575-.082-.164-.737-1.78-.999-2.409-.255-.618-.514-.534-.707-.544-.183-.009-.393-.01-.602-.01-.21 0-.547.079-.833.393-.286.314-1.092 1.069-1.092 2.607 0 1.538 1.119 3.023 1.274 3.228.155.205 2.19 3.344 5.305 4.693.74.32 1.318.51 1.77.653.743.236 1.419.203 1.953.123.595-.089 1.944-.795 2.218-1.562.274-.767.274-1.424.192-1.562-.082-.137-.3-.219-.628-.383z" />
            </svg>
            Chatear y Cotizar por WhatsApp Ahora
          </button>

          {/* Trust Guarantees */}
          <div className={styles.trustFooter}>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck}>✓</span>
              <span>Respuesta en menos de 15 minutos</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck}>✓</span>
              <span>Cotización exacta sin compromiso</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck}>✓</span>
              <span>Instalación limpia y nivelada</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
