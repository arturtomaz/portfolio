import { useEffect, useRef } from "react";

const foraDaJanela = ({ currentTarget, clientX, clientY }) => {
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  return clientX < left || clientX > right || clientY < top || clientY > bottom;
};

// Comportamento de um <dialog> modal: abre, trava a rolagem do fundo e fecha com
// Esc ou clique fora. Espalhe o retorno no <dialog>, que precisa ficar sempre montado.
function useJanela(aberta, aoFechar) {
  const janela = useRef(null);
  const apertouFora = useRef(false);

  // Trava a rolagem compensando a barra que some.
  useEffect(() => {
    if (!aberta) return;
    const dialogo = janela.current;
    const raiz = document.documentElement;
    const larguraDaBarra = window.innerWidth - raiz.clientWidth;
    raiz.style.overflow = "hidden";
    raiz.style.paddingRight = `${larguraDaBarra}px`;
    dialogo.showModal();

    return () => {
      raiz.style.overflow = "";
      raiz.style.paddingRight = "";
      dialogo.close();
    };
  }, [aberta]);

  return {
    ref: janela,
    onClose: aoFechar,
    onPointerDown: (evento) => {
      apertouFora.current = foraDaJanela(evento);
    },
    onClick: (evento) => {
      if (apertouFora.current && foraDaJanela(evento)) aoFechar();
      apertouFora.current = false;
    },
  };
}

export default useJanela;
