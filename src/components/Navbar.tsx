"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const closeMenu = () => {
    setMenuActive(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logoWrapper} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <Image
            src="/logo.png"
            alt="SoquiPro Logo"
            width={130}
            height={40}
            className={styles.logoImage}
            priority
          />
        </div>

        <ul className={`${styles.navLinks} ${menuActive ? styles.navLinksActive : ""}`}>
          <li>
            <a href="#inicio" className={styles.navLink} onClick={closeMenu}>
              Inicio
            </a>
          </li>
          <li>
            <a href="#servicios" className={styles.navLink} onClick={closeMenu}>
              Servicios
            </a>
          </li>
          <li>
            <a href="#video-reel" className={styles.navLink} onClick={closeMenu}>
              Reel
            </a>
          </li>
          <li>
            <a href="#comparativa" className={styles.navLink} onClick={closeMenu}>
              Comparativa
            </a>
          </li>
          <li>
            <a href="#nosotros" className={styles.navLink} onClick={closeMenu}>
              Nosotros
            </a>
          </li>
          <li>
            <a href="#contacto" className={styles.navLink} onClick={closeMenu}>
              Contacto
            </a>
          </li>
        </ul>

        <div className={styles.actions}>
          <a href="http://wa.link/fy2urg" target="_blank" rel="noopener noreferrer" className={styles.navBtn}>
            Cotizar
          </a>
        </div>

        <button
          className={`${styles.mobileToggle} ${menuActive ? styles.activeToggle : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
      </div>
    </nav>
  );
}
