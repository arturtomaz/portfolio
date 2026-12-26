import { Link, useParams } from "react-router-dom";
import Aparecer from "../components/Aparecer";
import Bolha from "../components/Bolha";
import Botao from "../components/Botao";
import Etiqueta from "../components/Etiqueta";
import GaleriaProjeto from "../components/GaleriaProjeto";
import GitHubIcon from "../components/icons/GitHubIcon";
import SetaDiagonalIcon from "../components/icons/SetaDiagonalIcon";
import SetaDireitaIcon from "../components/icons/SetaDireitaIcon";
import SetaEsquerdaIcon from "../components/icons/SetaEsquerdaIcon";
import LinhaProjeto from "../components/LinhaProjeto";
import LinkSecao from "../components/LinkSecao";
import { projetos, temProjetos } from "../data/conteudo";

const BOTAO = "flex-1 lg:max-w-[170px] lg:text-[14px]";
const ICONE = "size-[17px] lg:size-4";

function DetalhesProjeto() {
  const { id } = useParams();
  const indice = projetos.findIndex((p) => String(p.id) === id);

  if (indice === -1) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-8 px-6 py-20 text-center">
        <h1 className="text-[28px] font-semibold lg:text-[34px]">Projeto não encontrado.</h1>
        <Botao secao={temProjetos ? "projects" : "home"} className="px-6">
          <SetaEsquerdaIcon className="size-4" />
          {temProjetos ? "Voltar para os projetos" : "Voltar para a Home"}
        </Botao>
      </div>
    );
  }

  const projeto = projetos[indice];
  const proximo = projetos[(indice + 1) % projetos.length];
  const { nome, descricao, tecnologias, deploy, github, provisorio } = projeto;

  return (
    // No computador em tema claro, o design usa botão e etiquetas brancos, e não esverdeados.
    <div
      key={projeto.id}
      className="relative px-6 py-5 lg:pt-16 lg:pb-16 [--color-etiqueta:var(--color-etiqueta-neutra)]"
    >
      <Bolha className="-top-2 -left-[180px] lg:top-3 lg:-left-[200px]" />
      <Bolha className="top-[632px] -right-[145px] lg:top-[452px] lg:-right-[160px]" />

      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 lg:gap-[72px]">
        <nav aria-label="Trilha" className="flex items-center gap-4 lg:gap-6">
          <LinkSecao
            secao="projects"
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[10px] border border-borda bg-etiqueta px-[13px] text-[13px] transition-colors duration-200 hover:border-verde lg:h-[38px] lg:px-[17px] lg:text-[14px]"
          >
            <SetaEsquerdaIcon className="size-[15px] lg:size-4" />
            Voltar
          </LinkSecao>
          <p className="min-w-0 text-[12px] text-texto-suave lg:text-[14px]">
            <LinkSecao secao="projects" className="hover:text-texto">
              Projetos
            </LinkSecao>
            {" › "}
            <span aria-current="page">{nome}</span>
          </p>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,440fr)_minmax(0,696fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-0">
          <Aparecer de="esquerda" className="lg:col-start-1 lg:row-start-2">
            <div className="flex flex-col gap-6">
              <h1 className="degrade text-[34px] leading-[42px] font-semibold text-balance lg:text-[46px] lg:leading-[58px]">
                {nome}
              </h1>
              <p className="text-[15px] leading-[25px] lg:text-[17px] lg:leading-7">{descricao}</p>
            </div>
          </Aparecer>

          <Aparecer
            de="direita"
            atraso={0.1}
            className="min-w-0 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center"
          >
            <GaleriaProjeto projeto={projeto} />
          </Aparecer>

          <Aparecer atraso={0.2} className="lg:col-start-1 lg:row-start-3 lg:mt-6">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-2 lg:gap-x-3 lg:gap-y-2.5">
                {tecnologias.map((tecnologia) => (
                  <Etiqueta key={tecnologia} tamanho="media">
                    {tecnologia}
                  </Etiqueta>
                ))}
              </div>
              {(provisorio || deploy || github) && (
                <div className="flex gap-5 lg:gap-6">
                  {(provisorio || deploy) && (
                    <Botao href={deploy ? `https://${deploy}` : undefined} className={BOTAO}>
                      Site Demo
                      <SetaDiagonalIcon className={ICONE} />
                    </Botao>
                  )}
                  {(provisorio || github) && (
                    <Botao
                      href={github ? `https://github.com/arturtomaz/${github}` : undefined}
                      className={BOTAO}
                    >
                      GitHub
                      <GitHubIcon className={ICONE} />
                    </Botao>
                  )}
                </div>
              )}
            </div>
          </Aparecer>
        </div>

        <div className="mt-10 lg:mt-0">
          <LinhaProjeto projeto={projeto} />
        </div>

        {projetos.length > 1 && (
          <div className="flex justify-end">
            <Link
              to={`/projetos/${proximo.id}`}
              className="-my-2 inline-flex items-center gap-2.5 py-2 text-[15px] leading-5 font-semibold lg:text-[16px]"
            >
              Próximo projeto
              <SetaDireitaIcon className="size-[17px] text-destaque lg:size-[18px]" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default DetalhesProjeto;
