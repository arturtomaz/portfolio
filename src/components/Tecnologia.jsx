import useTema from "../hooks/useTema";

const TAMANHOS = {
  grade: {
    cartao:
      "group h-24 gap-2 rounded-[12px] transition-transform duration-300 motion-safe:hover:scale-105 lg:h-[140px] lg:gap-3.5 lg:rounded-[15px]",
    icone:
      "size-[38px] transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 lg:size-[60px]",
    nome: "text-[12px] leading-[15px] lg:text-[16px] lg:leading-[19px]",
  },
  janela: {
    cartao: "h-[70px] gap-1.5 rounded-[10px] lg:h-24 lg:w-[86px] lg:gap-2.5 lg:rounded-[15px]",
    icone: "size-7 lg:size-9",
    nome: "text-[10px] leading-3 lg:text-[12px] lg:leading-[15px]",
  },
};

// Cartão de uma tecnologia, na grade da seção ou na janela "Toda a stack".
function Tecnologia({ tecnologia, tamanho = "grade" }) {
  const { tema } = useTema();
  const classes = TAMANHOS[tamanho];
  const icone = (tema === "claro" && tecnologia.iconeClaro) || tecnologia.icone;

  return (
    <div className={`flex flex-col items-center justify-center bg-cartao ${classes.cartao}`}>
      <img src={`/stack/${icone}`} alt="" className={`object-contain ${classes.icone}`} />
      <span className={`text-center font-semibold ${classes.nome}`}>{tecnologia.nome}</span>
    </div>
  );
}

export default Tecnologia;
