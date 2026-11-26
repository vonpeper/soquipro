"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle class for floating light
    class Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 6 + 2;
        this.speedY = -(Math.random() * 0.4 + 0.1); // Slowly float upwards
        this.speedX = (Math.random() * 0.4 - 0.2);
        this.opacity = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Reset if out of screen
        if (this.y < 0) {
          this.y = height;
          this.x = Math.random() * width;
        }
        if (this.x < 0 || this.x > width) {
          this.x = Math.random() * width;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 40 }, () => new Particle());

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle TV layout grids (fine grey/purple lines)
      ctx.strokeStyle = "rgba(139, 92, 246, 0.03)";
      ctx.lineWidth = 1;
      
      // Vertical grid lines
      for (let x = 0; x < width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      // Horizontal grid lines
      for (let y = 0; y < height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw aspect ratio grid guide lines in center (representing TV screen placement)
      ctx.strokeStyle = "rgba(139, 92, 246, 0.08)";
      ctx.strokeRect(width / 2 - 250, height / 2 - 140, 500, 280);
      
      // Drawing small corner ticks for the TV box
      const cx = width / 2;
      const cy = height / 2;
      ctx.strokeStyle = "rgba(139, 92, 246, 0.2)";
      ctx.lineWidth = 2;
      
      // Top Left Corner
      ctx.beginPath();
      ctx.moveTo(cx - 260, cy - 130);
      ctx.lineTo(cx - 260, cy - 150);
      ctx.lineTo(cx - 240, cy - 150);
      ctx.stroke();

      // Top Right Corner
      ctx.beginPath();
      ctx.moveTo(cx + 260, cy - 130);
      ctx.lineTo(cx + 260, cy - 150);
      ctx.lineTo(cx + 240, cy - 150);
      ctx.stroke();

      // Bottom Left Corner
      ctx.beginPath();
      ctx.moveTo(cx - 260, cy + 130);
      ctx.lineTo(cx - 260, cy + 150);
      ctx.lineTo(cx - 240, cy + 150);
      ctx.stroke();

      // Bottom Right Corner
      ctx.beginPath();
      ctx.moveTo(cx + 260, cy + 130);
      ctx.lineTo(cx + 260, cy + 150);
      ctx.lineTo(cx + 240, cy + 150);
      ctx.stroke();

      // Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section id="inicio" className={styles.hero}>
      {/* HTML5 Canvas Background Animation */}
      <canvas ref={canvasRef} className={styles.canvasBackground} />

      {/* Grid crosshair corner decorations */}
      <div className={`${styles.crosshair} ${styles.topLeft}`} />
      <div className={`${styles.crosshair} ${styles.topRight}`} />
      <div className={`${styles.crosshair} ${styles.bottomLeft}`} />
      <div className={`${styles.crosshair} ${styles.bottomRight}`} />
      <div className={styles.tvDecorationOverlay} />

      <div className={`container ${styles.container}`}>
        
        {/* Large Purple Logo in Hero */}
        <div className={styles.logoContainer}>
          <Image
            src="/logo-purple-large.png"
            alt="SoquiPro Purple Logo"
            width={600}
            height={428}
            className={styles.logoImage}
            priority
          />
        </div>
        
        <div className={styles.titleContainer}>
          <span className="badge-purple" style={{ marginBottom: "1rem" }}>
            📍 Metepec &amp; Toluca • Instalación Certificada • Audio Residencial
          </span>
          <h1 className={styles.title}>
            <span className="gradient-text-purple">Instalación Profesional de Pantallas y Soportes para TV</span>
            <br />
            <span className="gradient-text-dark">en Metepec &amp; Audio Residencial</span>
          </h1>
        </div>

        <p className={styles.subtitle}>
          Montaje especializado de pantallas de 32&quot; a más de 100&quot; en tablaroca, concreto, ladrillo o madera en Metepec, Toluca y Estado de México. Venta de soportes de uso rudo certificados, nivelación láser milimétrica, cableado 100% oculto y diseño de audio residencial acústico.
        </p>

        <div className={styles.hashtag}>
          #NoHayMargenDeError
        </div>

        <div className={styles.ctaButtons}>
          <a
            href="http://wa.link/fy2urg?text=Hola%20SoquiPro%2C%20quiero%20cotizar%20un%20soporte%20e%20instalaci%C3%B3n%20en%20Metepec%20o%20Toluca."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Cotizar por WhatsApp
          </a>
          <a href="#soportes" className="btn-secondary">
            Ver Catálogo de Soportes
          </a>
        </div>

        {/* Trust Badges */}
        <div className={styles.trustPills}>
          <div className={styles.trustPill}>
            <span className={styles.trustPillIcon}>📍</span>
            <span>Metepec, Toluca &amp; Valle de Toluca</span>
          </div>
          <div className={styles.trustPill}>
            <span className={styles.trustPillIcon}>✓</span>
            <span>Nivelación Láser Milimétrica</span>
          </div>
          <div className={styles.trustPill}>
            <span className={styles.trustPillIcon}>🛡</span>
            <span>Especialistas en Tablaroca y Yeso</span>
          </div>
          <div className={styles.trustPill}>
            <span className={styles.trustPillIcon}>⚡</span>
            <span>Cableado 100% Oculto</span>
          </div>
          <div className={styles.trustPill}>
            <span className={styles.trustPillIcon}>🔊</span>
            <span>Audio Residencial &amp; Barras de Sonido</span>
          </div>
        </div>
      </div>
    </section>
  );
}
