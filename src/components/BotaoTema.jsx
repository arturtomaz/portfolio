import useTema from "../hooks/useTema";
import SolIcon from "./icons/SolIcon";

function BotaoTema() {
  const { tema, alternarTema } = useTema();

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={tema === "claro" ? "Usar tema escuro" : "Usar tema claro"}
      className="brilho-icone flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] bg-superficie text-texto lg:rounded-[5px]"
    >
      <SolIcon className="h-5 w-5" />
    </button>
  );
}

export default BotaoTema;
