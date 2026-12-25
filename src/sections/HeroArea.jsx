import Aparecer from "../components/Aparecer";
import Bolha from "../components/Bolha";
import Botao from "../components/Botao";
import Bubbles from "../components/Bubbles";
import Etiqueta from "../components/Etiqueta";
import TextoDigitando from "../components/TextoDigitando";
import EmailIcon from "../components/icons/EmailIcon";
import SetaDiagonalIcon from "../components/icons/SetaDiagonalIcon";

const tecnologias = ["Vue", "TypeScript", "React Native", "PostgreSQL"];

// Os degradês mudam com o tamanho e o tema (light-dark: claro, escuro).
const SOFTWARE =
  "bg-[linear-gradient(to_right,var(--color-texto)_30%,var(--degrade-3))] lg:bg-[linear-gradient(to_right,var(--color-texto),light-dark(color-mix(in_srgb,var(--color-verde-escuro)_80%,var(--color-texto)),color-mix(in_srgb,var(--color-verde-claro)_60%,var(--color-texto)))_80%,light-dark(var(--color-verde-escuro),var(--color-verde-claro))_95%)]";
const DEVELOPER =
  "degrade lg:bg-[linear-gradient(to_right,var(--degrade-1),light-dark(color-mix(in_srgb,var(--degrade-3)_70%,var(--degrade-1)),var(--degrade-2))_70%,light-dark(var(--degrade-3),color-mix(in_srgb,var(--degrade-3)_36%,var(--degrade-2))))]";

function HeroArea() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center gap-[18px] px-6 pt-6 pb-16 text-center lg:flex-row-reverse lg:justify-between lg:gap-8 lg:px-12 lg:pt-[60px] lg:pb-[140px] lg:text-left"
    >
      <Bolha className="top-[72px] left-[calc(50%-68px)] lg:hidden" />
      <Bubbles className="top-[84px] left-[calc(50%-300px)] hidden lg:block" />

      <Aparecer de="giro" atraso={0.2} className="w-[260px] shrink-0 lg:w-[min(550px,39vw)]">
        <img
          className="flutuar aspect-square w-full"
          src="/fotos/abertura.webp"
          alt="Artur sorrindo em frente a um totem de Ciência da Computação, numa rua"
          width="580"
          height="580"
        />
      </Aparecer>

      <div className="flex w-full min-w-0 flex-col gap-[18px] lg:max-w-[580px] lg:flex-1 lg:gap-6">
        <Aparecer de="esquerda">
          <h1 className="cursor-default text-[46px] leading-[52px] font-bold lg:text-[80px] lg:leading-[82px] lg:font-semibold">
            <span className={`block bg-clip-text text-transparent lg:w-fit ${SOFTWARE}`}>
              Software
            </span>
            {/* A folga embaixo impede o degradê de cortar o "p". */}
            <span className={`block lg:mt-0.5 lg:-mb-2 lg:w-fit lg:pb-2 ${DEVELOPER}`}>
              Developer
            </span>
          </h1>
        </Aparecer>

        <Aparecer de="esquerda" atraso={0.1} className="lg:mt-2.5">
          <TextoDigitando className="h-[27px] text-[22px] leading-[27px] lg:h-9 lg:text-[30px] lg:leading-9 lg:font-light" />
        </Aparecer>

        <Aparecer de="esquerda" atraso={0.2}>
          <p className="text-[14px] leading-[23px] text-texto-suave lg:text-[20px] lg:leading-[30px]">
            Conectando tecnologia a resultados concretos com soluções inovadoras que transformam de
            verdade.
          </p>
        </Aparecer>

        <ul className="flex flex-wrap justify-center gap-2 lg:justify-start lg:gap-2.5 xl:gap-4">
          {tecnologias.map((nome, i) => (
            <li key={nome}>
              <Aparecer de="zoom" atraso={0.3 + i * 0.08} className="h-[30px] lg:h-[38px]">
                <div className="flex">
                  <Etiqueta tamanho="grande">{nome}</Etiqueta>
                </div>
              </Aparecer>
            </li>
          ))}
        </ul>

        <Aparecer atraso={0.6} className="lg:mt-5">
          <div className="flex gap-5 lg:gap-8">
            <Botao secao="projects" className="flex-1 lg:w-[158px] lg:flex-none">
              Projetos
              <SetaDiagonalIcon className="-ml-1 h-[17px] w-[17px]" />
            </Botao>
            <Botao secao="contact" className="flex-1 lg:w-[158px] lg:flex-none">
              Contato
              <EmailIcon className="h-[15px] w-[15px]" />
            </Botao>
          </div>
        </Aparecer>
      </div>
    </section>
  );
}

export default HeroArea;
