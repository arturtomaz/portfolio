import Aparecer from "../components/Aparecer";
import Bolha from "../components/Bolha";
import Etiqueta from "../components/Etiqueta";
import CodigoIcon from "../components/icons/CodigoIcon";
import CurriculoIcon from "../components/icons/CurriculoIcon";
import IdiomasIcon from "../components/icons/IdiomasIcon";
import LinkSecao from "../components/LinkSecao";
import Secao from "../components/Secao";
import Selecao from "../components/Selecao";
import { temProjetos } from "../data/conteudo";
import links from "../data/links.json";

const IDIOMAS = [
  "Português · nativo",
  "Inglês · fluente",
  "Espanhol · intermediário",
  "Francês · básico",
];

const BOTAO =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border text-[15px] transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 lg:h-[46px] lg:px-[21px]";

const PARAGRAFO = "text-[15px] leading-[26px] font-light lg:text-[18px] lg:leading-[31px]";

function About() {
  return (
    <Secao
      id="about"
      titulo="Sobre mim"
      subtitulo="Conheça um pouco da minha trajetória profissional e pessoal."
      largura="max-w-[1200px]"
      className="pb-20 lg:pt-9 lg:pb-[100px]"
    >
      <Bolha className="top-[429px] -left-40 lg:top-[240px] lg:-left-[220px]" />
      <Bolha className="top-[340px] -right-[180px] hidden lg:block" />

      <div className="mx-auto mt-7 flex max-w-[600px] flex-col gap-7 lg:mt-[88px] lg:max-w-none lg:flex-row lg:items-start lg:gap-[8.333%]">
        <div className="relative mx-auto aspect-[327/340] w-full max-w-[327px] shrink-0 lg:mx-0 lg:aspect-[500/620] lg:w-[41.667%] lg:max-w-[500px]">
          <Aparecer
            de="giro"
            className="absolute top-[2.353%] left-[4.893%] w-[79.51%] lg:top-0 lg:left-0 lg:w-full"
          >
            <Selecao alcas="foto" tamanhoAlca="size-2.5 lg:size-3">
              <img
                src="/fotos/sobre.webp"
                alt="Artur Tribeck ao lado do computador quântico IBM Quantum System One"
                width="500"
                height="500"
                loading="lazy"
                className="brilho-foto aspect-square w-full rounded-full object-cover"
              />
            </Selecao>
          </Aparecer>
          <Aparecer
            de="zoom"
            atraso={0.2}
            className="absolute top-[54.706%] left-[52.905%] w-[45.872%] lg:top-[58.065%] lg:left-[62%] lg:w-[52%]"
          >
            <img
              src="/fotos/corrida.webp"
              alt="Artur Tribeck correndo em uma prova de rua"
              width="260"
              height="260"
              loading="lazy"
              className="brilho-foto aspect-square w-full rounded-full object-cover outline-[3px] -outline-offset-3 outline-verde lg:outline-4 lg:-outline-offset-4"
            />
          </Aparecer>
        </div>

        <div className="flex min-w-0 flex-col gap-7 lg:mt-3 lg:flex-1 lg:gap-5">
          <div className="flex flex-col gap-4 lg:gap-5">
            <Aparecer de="direita">
              <p className={PARAGRAFO}>
                Olá, me chamo Artur. Sou apaixonado por tecnologia desde
                pequeno: tive meu primeiro contato com um computador por volta
                dos 5 anos. Depois vieram os jogos e a edição de vídeo, um hobby
                que me tornou um bom autodidata.
              </p>
            </Aparecer>
            <Aparecer de="direita" atraso={0.1}>
              <p className={PARAGRAFO}>
                Comecei a programar em 2021, ainda no ensino médio, por cursos
                online, e em 2024 entrei em:
              </p>
            </Aparecer>
            <Aparecer de="zoom" atraso={0.2} className="w-full max-w-[470px] p-[5px]">
              <Selecao className="bg-selecao px-3 pt-2 pb-[11px] lg:px-4 lg:pb-2.5">
                <p className="text-[17px] leading-[21px] font-semibold text-realce lg:text-[20px] lg:leading-6">
                  Ciência da Computação
                </p>
                <p className="mt-[5px] text-[12px] leading-[15px] lg:mt-1 lg:text-[15px] lg:leading-[18px]">
                  Universidade Federal de Santa Catarina (UFSC)
                </p>
              </Selecao>
            </Aparecer>
            <Aparecer de="direita" atraso={0.3}>
              <p className={PARAGRAFO}>
                Desde então procuro desafios que me tirem da zona de conforto.
                Foi assim que me aproximei também de liderança, produto e
                negócios.
              </p>
            </Aparecer>
            <Aparecer de="direita" atraso={0.4}>
              <p className={PARAGRAFO}>
                Fora da tela, curto esportes, principalmente corrida.
              </p>
            </Aparecer>
          </div>

          <Aparecer>
            <div className="flex flex-wrap items-center gap-2 lg:gap-2.5 [--color-etiqueta:var(--color-etiqueta-neutra)] xl:flex-nowrap">
              <IdiomasIcon className="hidden size-5 shrink-0 text-destaque lg:block" />
              <ul aria-label="Idiomas" className="contents">
                {IDIOMAS.map((idioma) => (
                  <li key={idioma} className="flex">
                    <Etiqueta>{idioma}</Etiqueta>
                  </li>
                ))}
              </ul>
            </div>
          </Aparecer>

          <Aparecer atraso={0.1}>
            <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
              {/* Sozinho, o botão não ocupa a largura toda no celular e no tablet. */}
              <a
                href={links.curriculo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BOTAO} border-verde bg-verde font-semibold text-sobre-verde ${
                  temProjetos ? "" : "w-[180px] lg:w-auto"
                }`}
              >
                <CurriculoIcon className="size-5" />
                Meu currículo
              </a>
              {temProjetos && (
                <LinkSecao secao="projects" className={`${BOTAO} border-destaque text-destaque`}>
                  <CodigoIcon className="size-5" />
                  Meus projetos
                </LinkSecao>
              )}
            </div>
          </Aparecer>
        </div>
      </div>
    </Secao>
  );
}

export default About;
