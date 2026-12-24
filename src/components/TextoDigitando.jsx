import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import frases from "../data/frases.json";

const DIGITAR = 80;
const APAGAR = 40;
const PAUSA_CHEIA = 1800;
const PAUSA_VAZIA = 400;

// Escreve e apaga as frases, letra por letra, com o cursor acompanhando.
function TextoDigitando({ className }) {
  const semMovimento = useReducedMotion();
  const [{ indice, letras, apagando }, setEstado] = useState({
    indice: 0,
    letras: 0,
    apagando: false,
  });
  const frase = frases[indice];

  useEffect(() => {
    if (semMovimento) return;

    const cheia = !apagando && letras === frase.length;
    const vazia = apagando && letras === 0;
    let espera = apagando ? APAGAR : DIGITAR;
    if (cheia) espera = PAUSA_CHEIA;
    if (vazia) espera = PAUSA_VAZIA;

    const timer = setTimeout(() => {
      if (cheia) {
        setEstado({ indice, letras, apagando: true });
      } else if (vazia) {
        setEstado({ indice: (indice + 1) % frases.length, letras: 0, apagando: false });
      } else {
        setEstado({ indice, letras: letras + (apagando ? -1 : 1), apagando });
      }
    }, espera);

    return () => clearTimeout(timer);
  }, [indice, letras, apagando, frase, semMovimento]);

  return (
    <h2 className={className}>
      <span className="sr-only">{frases.join(", ")}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {semMovimento ? frase : frase.slice(0, letras)}
        <span className="cursor-digitando" />
      </span>
    </h2>
  );
}

export default TextoDigitando;
