import { Link } from 'react-router-dom';
import LinkExternoIcon from './icons/LinkExternoIcon';

function Projeto(props) {
  const p = props.projeto;
  return (
    <div className="group h-[100%] p-5 rounded-[15px] bg-cartao transition-colors duration-200 border-[2px] border-[transparent] hover:border-verde">
      <div className="overflow-hidden rounded-[15px] h-[170px]">
        <img
          className="w-full h-full object-cover content-center text-center transition-transform duration-300 transform origin-center group-hover:scale-110"
          loading="lazy"
          src={`/projects-images/${p.caminho}/${p.imagens[0]}`}
          alt="Imagem indisponível no momento."
        />
      </div>
      <div className="mt-3 flex flex-col justify-between">
        {/* Descrição */}
        <div>
          <h1 className="text-[20px] font-bold bg-gradient-to-r from-verde-palido from-[0%] to-verde-claro to-[40%] text-transparent bg-clip-text">
            {p.nome}
          </h1>
          <p className="text-texto-suave text-[15px] font-medium mt-2 truncate-text-2-lines">
            {p.descricao || "A descrição do projeto não está disponível. Por favor, verifique mais tarde."}
          </p>
        </div>
        {/* Botões */}
        <div className="text-[13px] sm:text-[16px] mt-5 flex items-center justify-between">
          <a
            className="flex items-center text-link gap-1 hover:brightness-140 transition-all duration-200"
            href={`https://${p.deploy}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Site Demo
            <LinkExternoIcon className="w-[15px] h-[15px] sm:w-[18px] sm:h-[18px]" />
          </a>
          <Link to={`/projetos/${p.id}`} className="flex items-center text-[12px] sm:text-[14px] py-2 px-3 rounded-[10px] bg-texto-suave/20 hover:bg-texto-suave/25 hover:scale-[1.05] transition-transform duration-200">
            Detalhes{" ->"}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Projeto;
