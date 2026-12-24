import CertificadoIcon from "./icons/CertificadoIcon";
import CodigoIcon from "./icons/CodigoIcon";
import FormasIcon from "./icons/FormasIcon";

const icones = {
  projetos: CodigoIcon,
  certificados: CertificadoIcon,
  tecnologias: FormasIcon,
};

function BotaoPortfolio(props) {
  const tipo = props.nome.toLowerCase();
  const isActive = props.ativo.toLowerCase() === tipo;
  const Icone = icones[tipo];

  return (
    <div onClick={() => props.onClick(tipo)} className={`group relative flex flex-col flex-1 items-center justify-center px-2 py-4 rounded-[15px] ${isActive ? "text-texto" : "text-texto-suave"} hover:text-texto ${isActive ? "bg-verde/15" :  "bg-verde/0"} hover:bg-verde/10 transition-colors duration-200 cursor-pointer`}>
      <Icone className="w-[20px] h-[20px] sm:w-[25px] sm:h-[25px] group-hover:scale-[1.1] group-hover:rotate-[8deg] group-hover:translate-y-[-5px] transition-transform duration-200 ease-in-out" />
      <h1 className="group-hover:translate-y-[-5px] font-extrabold text-[12px] sm:text-[18px] transition-transform duration-200 ease-in-out">{props.nome}</h1>
    </div>
  );
}

export default BotaoPortfolio;
