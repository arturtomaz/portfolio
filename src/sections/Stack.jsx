import { useState } from "react";
import Aparecer from "../components/Aparecer";
import MaisIcon from "../components/icons/MaisIcon";
import JanelaStack from "../components/JanelaStack";
import Secao from "../components/Secao";
import Tecnologia from "../components/Tecnologia";
import { stack } from "../data/portfolio_data.json";

const todas = stack.areas.flatMap((area) => area.itens);
const principais = stack.principais.map((id) => todas.find((tecnologia) => tecnologia.id === id));

// Atraso por coluna, para os cartões entrarem em cascata.
const atraso = (indice) => (indice % 6) * 0.08;

function Stack() {
  const [janelaAberta, setJanelaAberta] = useState(false);

  return (
    <Secao
      id="stack"
      titulo="Stack"
      subtitulo="As ferramentas que uso para tirar ideias do papel."
    >
      <ul className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:mt-12 lg:gap-[22px]">
        {principais.map((tecnologia, indice) => (
          <li key={tecnologia.id}>
            <Aparecer de="giro" atraso={atraso(indice)}>
              <Tecnologia tecnologia={tecnologia} />
            </Aparecer>
          </li>
        ))}
        <li>
          <Aparecer de="giro" atraso={atraso(principais.length)}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setJanelaAberta(true)}
              className="brilho flex h-24 shadow-(--brilho-cartao) w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] bg-superficie text-[12px] leading-[15px] font-semibold lg:h-[140px] lg:gap-3.5 lg:rounded-[15px] lg:text-[16px] lg:leading-[19px]"
            >
              <MaisIcon className="size-[34px] text-realce lg:size-[52px]" />
              Ver tudo
            </button>
          </Aparecer>
        </li>
      </ul>
      <JanelaStack
        areas={stack.areas}
        aberta={janelaAberta}
        aoFechar={() => setJanelaAberta(false)}
      />
    </Secao>
  );
}

export default Stack;
