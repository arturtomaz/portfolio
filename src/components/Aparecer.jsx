import { useRef } from "react";
import { useInView } from "motion/react";
import * as Motion from "motion/react-m";

const origens = {
  baixo: { y: 48 },
  cima: { y: -32 },
  esquerda: { x: -64 },
  direita: { x: 64 },
  zoom: { scale: 0.7 },
  giro: { scale: 0.6, rotate: -12 },
};

// Entrada de um bloco ou item. Repete toda vez que ele volta para a tela.
// Quem é observado é o contêiner parado, para o movimento não se realimentar.
function Aparecer({ children, de = "baixo", atraso = 0, className }) {
  const ref = useRef(null);
  const visivel = useInView(ref, { margin: "0px 0px -8% 0px" });
  const escondido = { opacity: 0, ...origens[de] };

  return (
    <div ref={ref} className={className}>
      <Motion.div
        className="h-full"
        initial={escondido}
        animate={visivel ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 } : escondido}
        transition={
          visivel
            ? { duration: 0.6, delay: atraso, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.2 }
        }
      >
        {children}
      </Motion.div>
    </div>
  );
}

export default Aparecer;
