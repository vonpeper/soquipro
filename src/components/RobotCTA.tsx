import { InteractiveRobotSpline } from "@/components/ui/interactive-3d-robot";
import styles from "./RobotCTA.module.css";

export default function RobotCTA() {
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  return (
    <section className={styles.robotSection}>
      
      {/* 3D Spline Canvas Interactive Robot (Full Background) */}
      <div className={styles.splineContainer}>
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="w-full h-full"
        />
      </div>

      {/* Text Overlay (Centered, Click-through to Spline) */}
      <div className={styles.overlay}>
        <div className={styles.textBlock}>
          <span className={styles.badge}>Experiencia Interactiva 3D</span>
          
          <h2 className={styles.title}>
            <span className={styles.gradientPurple}>El futuro de las pantallas residenciales.</span>
            <br />
            <span>Este es el robot interactivo Whobee.</span>
          </h2>
          
          <p className={styles.description}>
            Nuestros montajes no son solo colgar una pantalla. Calibramos, automatizamos y creamos ecosistemas inteligentes de entretenimiento para tu hogar.
          </p>
          
          <div className={styles.hashtag}>
            #NoHayMargenDeError
          </div>
          
          {/* Action button enabled for mouse clicks */}
          <div className={styles.btnWrapper}>
            <a
              href="http://wa.link/fy2urg"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Comenzar Proyecto
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
