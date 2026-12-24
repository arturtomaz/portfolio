import { useScroll } from "motion/react";
import * as Motion from "motion/react-m";

// Linha no topo que mostra quanto da página já foi vista.
function BarraProgresso() {
  const { scrollYProgress } = useScroll();

  return (
    <Motion.div
      aria-hidden="true"
      className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-verde-escuro via-verde to-verde-claro"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export default BarraProgresso;
