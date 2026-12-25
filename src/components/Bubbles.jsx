import { useEffect } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as Motion from "motion/react-m";

// Quanto da distância até o cursor as bolhas percorrem (0 a 1).
const ALCANCE = 0.4;
// Distância máxima do centro, em px, para não chegarem aos cantos.
const LIMITE = 200;
const MOLA = { stiffness: 1.5, damping: 3.5 };

const limitar = (valor) => Math.max(-LIMITE, Math.min(LIMITE, valor));

// Bolhas da abertura. No computador, vão devagar na direção do mouse.
// A posição vem de `className`.
function Bubbles({ className = "" }) {
  const semMovimento = useReducedMotion();
  const alvoX = useMotionValue(0);
  const alvoY = useMotionValue(0);
  const x = useSpring(alvoX, MOLA);
  const y = useSpring(alvoY, MOLA);

  useEffect(() => {
    if (semMovimento) return;

    const seguir = (evento) => {
      if (evento.pointerType !== "mouse") return;
      alvoX.set(limitar((evento.clientX - window.innerWidth / 2) * ALCANCE));
      alvoY.set(limitar((evento.clientY - window.innerHeight / 2) * ALCANCE));
    };

    window.addEventListener("pointermove", seguir);
    return () => window.removeEventListener("pointermove", seguir);
  }, [semMovimento, alvoX, alvoY]);

  return (
    <div className={`blob-cont ${className}`} aria-hidden="true">
      <Motion.div className="relative h-full w-full" style={{ x, y }}>
        <div className="green blob"></div>
        <div className="light-green blob"></div>
        <div className="dark-green blob"></div>
      </Motion.div>
    </div>
  );
}

export default Bubbles;
