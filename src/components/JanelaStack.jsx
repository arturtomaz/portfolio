import { useEffect, useId, useRef } from "react";
import useTema from "../hooks/useTema";
import FecharIcon from "./icons/FecharIcon";
import Tecnologia from "./Tecnologia";

const foraDaJanela = ({ currentTarget, clientX, clientY }) => {
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  return clientX < left || clientX > right || clientY < top || clientY > bottom;
};

// Janela com todas as tecnologias, por área. Em tela pequena, ocupa a tela toda.
function JanelaStack({ areas, aberta, aoFechar }) {
  const janela = useRef(null);
  const apertouFora = useRef(false);
  const idTitulo = useId();
  const { tema } = useTema();

  // Abre como modal e trava a rolagem do fundo, compensando a barra que some.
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

  return (
    <dialog
      ref={janela}
      aria-labelledby={idTitulo}
      onClose={aoFechar}
      onPointerDown={(evento) => {
        apertouFora.current = foraDaJanela(evento);
      }}
      onClick={(evento) => {
        if (apertouFora.current && foraDaJanela(evento)) aoFechar();
        apertouFora.current = false;
      }}
      className={`m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-fundo text-texto transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none starting:translate-y-4 starting:opacity-0 lg:h-[660px] lg:max-h-[calc(100dvh-48px)] lg:w-[1020px] lg:max-w-[calc(100%-32px)] lg:rounded-[20px] lg:bg-painel lg:shadow-[var(--brilho-foto)] ${
        tema === "claro" ? "backdrop:bg-[#0f1a1673]" : "backdrop:bg-[#000000b8]"
      }`}
    >
      <div className="flex flex-col gap-4 px-6 py-5 lg:gap-7 lg:p-9">
        <div className="flex h-10 items-center justify-between lg:h-9">
          <h2
            id={idTitulo}
            className="degrade text-[24px] leading-[29px] font-semibold lg:bg-none lg:text-[28px] lg:leading-[34px] lg:text-texto"
          >
            Toda a stack
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="brilho flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-superficie lg:rounded-full lg:bg-etiqueta lg:shadow-none lg:after:hidden lg:hover:transform-none"
          >
            <FecharIcon className="size-5 lg:size-[18px]" />
          </button>
        </div>

        <div className="flex flex-col gap-4 lg:gap-6">
          {areas.map((area) => (
            <section
              key={area.nome}
              className="flex flex-col gap-2 lg:min-h-[100px] lg:flex-row lg:items-center lg:gap-5"
            >
              <h3 className="text-[13px] leading-4 font-semibold text-texto-suave lg:w-[clamp(120px,calc(100%-778px),170px)] lg:shrink-0 lg:text-[16px] lg:leading-[19px] lg:text-destaque">
                {area.nome}
              </h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(68px,1fr))] gap-x-[9px] gap-y-2 lg:flex lg:min-w-0 lg:flex-wrap lg:gap-2.5">
                {area.itens.map((tecnologia) => (
                  <li key={tecnologia.id}>
                    <Tecnologia tecnologia={tecnologia} tamanho="janela" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default JanelaStack;
