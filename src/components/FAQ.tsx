"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";
import { faqsData } from "@/data/faqs";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`section-padding ${styles.faqSection}`}>
      <div className="container">
        
        {/* Header */}
        <div className={styles.header}>
          <span className="badge-purple">Preguntas Frecuentes</span>
          <h2 className={styles.title}>Dudas Resueltas con Claridad</h2>
          <p className={styles.description}>
            Todo lo que necesitas saber antes de instalar tu pantalla. Respuestas claras respaldadas por 15 años de experiencia técnica.
          </p>
        </div>

        {/* Accordion */}
        <div className={styles.faqContainer}>
          {faqsData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.questionButton}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <div
                    className={`${styles.iconWrapper} ${
                      isOpen ? styles.iconWrapperRotated : ""
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.answerWrapper}>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* More Questions Box */}
        <div className={styles.moreQuestionsBox}>
          <div className={styles.moreTitle}>¿Tienes una pregunta específica sobre tu espacio?</div>
          <p className={styles.moreSub}>
            Envíanos una foto de tu muro y el modelo de tu pantalla por WhatsApp para recibir asesoría personalizada al instante.
          </p>
          <a
            href="http://wa.link/fy2urg?text=Hola%20SoquiPro%2C%20tengo%20una%20duda%20espec%C3%ADfica%20sobre%20la%20instalaci%C3%B3n%20de%20mi%20pantalla."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moreBtn}
          >
            <span>Consultar por WhatsApp</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
