import Aparecer from "./Aparecer";
import Botao from "./Botao";
import Etiqueta from "./Etiqueta";
import ImagemProjeto from "./ImagemProjeto";
import SetaDiagonalIcon from "./icons/SetaDiagonalIcon";
import SetaDireitaIcon from "./icons/SetaDireitaIcon";

// Projeto em destaque na Home. `invertido` põe a imagem à direita no computador.
function Projeto({ projeto, invertido }) {
  const { id, nome, descricao, tecnologias, deploy, imagens, provisorio } = projeto;

  return (
    <article
      className={`group flex flex-col gap-7 lg:items-center lg:gap-12 ${
        invertido ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <Aparecer de={invertido ? "direita" : "esquerda"} className="lg:min-w-0 lg:flex-[560]">
        <ImagemProjeto
          projeto={projeto}
          arquivo={imagens[0]}
          alt={`${nome}, tela 1`}
          className="brilho-foto h-[190px] w-full rounded-[15px] text-[13px] transition-transform duration-300 motion-safe:group-hover:scale-[1.02] sm:aspect-[7/4] sm:h-auto lg:text-[14px]"
        />
      </Aparecer>

      <Aparecer atraso={0.12} className="lg:min-w-0 lg:flex-[492]">
        <div className="flex flex-col gap-3">
          <h3 className="text-[20px] leading-6 font-semibold lg:text-[30px] lg:leading-9">
            {nome}
          </h3>
          <p className="text-[14px] leading-[23px] lg:text-[17px] lg:leading-[30px] lg:font-light">
            {descricao}
          </p>
          <div className="flex flex-wrap gap-2">
            {tecnologias.map((tecnologia) => (
              <Etiqueta key={tecnologia}>{tecnologia}</Etiqueta>
            ))}
          </div>
          <div className="flex gap-4 lg:gap-8 lg:pt-[18px]">
            {(provisorio || deploy) && (
              <Botao
                href={deploy ? `https://${deploy}` : undefined}
                className="flex-1 lg:max-w-[150px]"
              >
                Site Demo
                <SetaDiagonalIcon className="size-4" />
              </Botao>
            )}
            <Botao
              para={`/projetos/${id}`}
              aria-label={`Detalhes de ${nome}`}
              className="flex-1 lg:max-w-[150px]"
            >
              Detalhes
              <SetaDireitaIcon className="size-4" />
            </Botao>
          </div>
        </div>
      </Aparecer>
    </article>
  );
}

export default Projeto;
