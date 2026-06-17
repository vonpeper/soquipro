"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./VideoReel.module.css";

export default function VideoReel() {
  const [isOpen, setIsOpen] = useState(false);

  const openLightbox = () => {
    setIsOpen(true);
    document.body.style.overflow = "hidden"; // Disable body scroll
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = "unset"; // Enable body scroll
  };

  return (
    <section id="video-reel" className={`section-padding ${styles.videoReelSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className="badge-purple">En Acción</span>
          <h2 className={styles.title}>Instalaciones Extraordinarias</h2>
          <p className={styles.description}>
            Observa el nivel de detalle y precisión estética que aplicamos en cada uno de nuestros proyectos de integración audiovisual.
          </p>
        </div>

        {/* Video Card Trigger */}
        <div className={styles.playerCard} onClick={openLightbox}>
          <Image
            src="/home_theater_reel.png"
            alt="Home Theater SoquiPro Showcase"
            width={800}
            height={450}
            className={styles.thumbnail}
            priority
          />
          <div className={styles.overlay}>
            <div className={styles.playButton}>
              <div className={styles.playIcon} />
            </div>
            <span className={styles.playText}>Ver video reel</span>
          </div>
        </div>

        {/* Cinematic Lightbox Modal */}
        <div
          className={`${styles.lightbox} ${isOpen ? styles.lightboxActive : ""}`}
          onClick={closeLightbox}
        >
          <div
            className={`${styles.lightboxContent} ${styles.shortsContent}`}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking video
          >
            <button className={styles.closeButton} onClick={closeLightbox} aria-label="Cerrar video">
              &times;
            </button>
            {isOpen && (
              <iframe
                src="https://www.youtube.com/embed/1-mrFtf1QL4?autoplay=1&mute=0&rel=0&modestbranding=1"
                title="SoquiPro Video Reel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={styles.iframe}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
