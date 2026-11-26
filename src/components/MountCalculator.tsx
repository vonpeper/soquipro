"use client";

import { useState } from "react";
import styles from "./MountCalculator.module.css";

type TvSize = '32-43' | '50-55' | '65-75' | '85-100';
type WallType = 'concreto' | 'tablaroca' | 'madera';
type MotionType = 'fijo' | 'inclinable' | 'articulado';

export default function MountCalculator() {
  const [tvSize, setTvSize] = useState<TvSize>('65-75');
  const [wallType, setWallType] = useState<WallType>('concreto');
  const [motionType, setMotionType] = useState<MotionType>('articulado');
  const [hiddenCables, setHiddenCables] = useState<boolean>(true);

  // Recommendations logic
  const getRecommendation = () => {
    let bracketName = "Soporte Articulado de Brazo Doble (Heavy-Duty)";
    let anchorType = "Taquetes expansivos de alta resistencia para concreto";
    let estimatedTime = "45 - 60 minutos";

    if (motionType === 'fijo') {
      bracketName = "Soporte Fijo Ultra-Slim Minimalista";
    } else if (motionType === 'inclinable') {
      bracketName = "Soporte Inclinable Antirreflejo (-15°)";
    } else {
      bracketName = tvSize === '85-100' 
        ? "Soporte Articulado Doble Reforzado Titanium (100 kg)" 
        : "Soporte Articulado de Brazo Doble";
    }

    if (wallType === 'tablaroca') {
      anchorType = "Detección magnética + Anclajes estructurales a montantes metálicos";
      estimatedTime = "60 - 75 minutos";
    } else if (wallType === 'madera') {
      anchorType = "Pernos tirafondo para madera sólida con placa de repartición";
    }

    const sizeLabels: Record<TvSize, string> = {
      '32-43': '32" a 43"',
      '50-55': '50" a 55"',
      '65-75': '65" a 75"',
      '85-100': '85" a más de 100"'
    };

    const wallLabels: Record<WallType, string> = {
      'concreto': 'Concreto / Ladrillo',
      'tablaroca': 'Tablaroca / Drywall',
      'madera': 'Madera / Mármol'
    };

    const motionLabels: Record<MotionType, string> = {
      'fijo': 'Fijo (Pegado a la pared)',
      'inclinable': 'Inclinable (Antirreflejo)',
      'articulado': 'Articulado (Giro total)'
    };

    const message = `Hola SoquiPro, calculé mi instalación en su web:\n• Pantalla: ${sizeLabels[tvSize]}\n• Muro: ${wallLabels[wallType]}\n• Movimiento: ${motionLabels[motionType]}\n• Ocultamiento de cables: ${hiddenCables ? 'Sí, solicitado' : 'No necesario'}\n\n¿Tienen disponibilidad y me pueden compartir su cotización?`;

    const whatsappUrl = `http://wa.link/fy2urg?text=${encodeURIComponent(message)}`;

    return {
      bracketName,
      anchorType,
      estimatedTime,
      whatsappUrl,
      sizeLabel: sizeLabels[tvSize],
      wallLabel: wallLabels[wallType]
    };
  };

  const rec = getRecommendation();

  return (
    <section id="calculador" className={`section-padding ${styles.calculatorSection}`}>
      <div className="container">
        
        {/* Header */}
        <div className={styles.header}>
          <span className="badge-purple">Herramienta Interactiva</span>
          <h2 className={styles.title}>Calcula tu Soporte e Instalación</h2>
          <p className={styles.description}>
            Selecciona las características de tu pantalla y espacio. Nuestro algoritmo te indicará la solución técnica certificada para que tu instalación sea 100% segura.
          </p>
        </div>

        {/* Calculator Card */}
        <div className={styles.calculatorCard}>
          
          {/* Controls Column */}
          <div className={styles.controlsCol}>
            
            {/* Step 1: Size */}
            <div className={styles.stepBlock}>
              <div className={styles.stepLabel}>
                <span className={styles.stepNumber}>1</span>
                <span>Tamaño de tu pantalla</span>
              </div>
              <div className={styles.optionsGrid}>
                {(['32-43', '50-55', '65-75', '85-100'] as TvSize[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setTvSize(size)}
                    className={`${styles.optionBtn} ${tvSize === size ? styles.optionBtnActive : ''}`}
                  >
                    <span className={styles.optionIcon}>📺</span>
                    <span>
                      {size === '32-43' && '32" - 43"'}
                      {size === '50-55' && '50" - 55"'}
                      {size === '65-75' && '65" - 75"'}
                      {size === '85-100' && '85" - 100"+'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Wall Type */}
            <div className={styles.stepBlock}>
              <div className={styles.stepLabel}>
                <span className={styles.stepNumber}>2</span>
                <span>Tipo de Muro o Superficie</span>
              </div>
              <div className={styles.optionsGrid}>
                {[
                  { id: 'concreto', label: 'Concreto / Ladrillo', icon: '🧱' },
                  { id: 'tablaroca', label: 'Tablaroca / Drywall', icon: '🏗️' },
                  { id: 'madera', label: 'Madera / Mármol', icon: '🪵' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWallType(item.id as WallType)}
                    className={`${styles.optionBtn} ${wallType === item.id ? styles.optionBtnActive : ''}`}
                  >
                    <span className={styles.optionIcon}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Movement */}
            <div className={styles.stepBlock}>
              <div className={styles.stepLabel}>
                <span className={styles.stepNumber}>3</span>
                <span>Movilidad deseada</span>
              </div>
              <div className={styles.optionsGrid}>
                {[
                  { id: 'fijo', label: 'Fijo (Pegado a pared)', icon: '🖼️' },
                  { id: 'inclinable', label: 'Inclinable (-15°)', icon: '📐' },
                  { id: 'articulado', label: 'Brazo Articulado (Giro)', icon: '🔄' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMotionType(item.id as MotionType)}
                    className={`${styles.optionBtn} ${motionType === item.id ? styles.optionBtnActive : ''}`}
                  >
                    <span className={styles.optionIcon}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle: Hidden Cables */}
            <div
              className={styles.toggleRow}
              onClick={() => setHiddenCables(!hiddenCables)}
            >
              <div className={styles.toggleLabel}>
                <span className={styles.toggleTitle}>Ocultamiento de Cables</span>
                <span className={styles.toggleSub}>Sin cables de corriente, HDMI ni antenas visibles</span>
              </div>
              <div className={`${styles.switch} ${hiddenCables ? styles.switchActive : ''}`}>
                <div className={`${styles.switchHandle} ${hiddenCables ? styles.switchHandleActive : ''}`} />
              </div>
            </div>

          </div>

          {/* Result Column */}
          <div className={styles.resultCol}>
            <div>
              <div className={styles.resultHeader}>
                <span className={styles.resultBadge}>Configuración Recomendada</span>
                <h3 className={styles.resultTitle}>{rec.bracketName}</h3>
              </div>

              <div className={styles.resultDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>✓</span>
                  <div className={styles.detailText}>
                    <span className={styles.detailLabel}>Fijación Técnica</span>
                    <span className={styles.detailVal}>{rec.anchorType}</span>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>⏱</span>
                  <div className={styles.detailText}>
                    <span className={styles.detailLabel}>Tiempo de Instalación</span>
                    <span className={styles.detailVal}>{rec.estimatedTime}</span>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>✨</span>
                  <div className={styles.detailText}>
                    <span className={styles.detailLabel}>Acabado Estético</span>
                    <span className={styles.detailVal}>
                      {hiddenCables ? 'Cableado oculto + Nivelación Láser' : 'Nivelación Láser certificada'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.resultCta}>
              <a
                href={rec.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappResultBtn}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Cotizar por WhatsApp</span>
              </a>

              <p className={styles.guaranteeNote}>
                Respuesta en menos de 15 minutos • Asesoría técnica directa con Bernardo o Diego.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
