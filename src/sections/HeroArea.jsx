import TextoDigitando from "../components/TextoDigitando";
import Aparecer from "../components/Aparecer";
import BotaoHero from "../components/BotaoHero";
import TecnologiaHero from "../components/TecnologiaHero";

function HeroArea() {
  return (
    <section
      id="home"
      className="h-fit flex flex-col lg:flex-row items-center justify-between pb-[80px] sm:pb-[140px] 2xl:px-10"
    >
      {/* ESQUERDA */}
      <div className="flex-1 flex flex-col h-[100%] gap-5">
        {/* Hero Title */}
        <Aparecer de="esquerda">
        <div className="text-[60px] sm:text-[80px] font-semibold cursor-default">
          <h1 className="bg-gradient-to-r from-white from-0% via-verde-palido via-80% to-verde-claro to-95% text-transparent bg-clip-text">
            Software
          </h1>
          <h1 className="mt-[-40px] bg-gradient-to-r from-verde-escuro from-0% via-verde via-70% to-verde-claro to-150% text-transparent bg-clip-text">
            Developer
          </h1>
        </div>
        </Aparecer>
        {/* Texto digitando */}
        <Aparecer de="esquerda" atraso={0.1}>
                <TextoDigitando className="font-light text-[20px] sm:text-[30px]" />
        </Aparecer>
        {/* Frase de impacto */}
        <Aparecer de="esquerda" atraso={0.2}>
                <div>
          <h2 className="font-semilight text-[16px] sm:text-[20px] text-texto-suave">
            Conectando tecnologia a resultados concretos com soluções inovadoras
            que transformam de verdade.
          </h2>
        </div>
        </Aparecer>
        {/* Tecnologias Principais */}
        <div className="flex flex-wrap gap-y-3 gap-x-4 w-[95%]">
          {["Vue", "React Native", "TypeScript", "PostgreSQL"].map((nome, i) => (
            <Aparecer key={nome} de="zoom" atraso={0.3 + i * 0.08}>
              <TecnologiaHero nome={nome} />
            </Aparecer>
          ))}
        </div>
        {/* Botões */}
        <Aparecer atraso={0.6}>
        <div className="flex gap-4 sm:gap-8 mt-5">
          <BotaoHero nome="Projetos" link="projects" icon="newtab" />
          <BotaoHero nome="Contato" link="contact" icon="mail" />
        </div>
        </Aparecer>
      </div>

      {/* DIREITA */}
      <div className="z-2 flex-1 h-[100%] mt-[50px]">
        <div className="flex justify-center items-center">
          <Aparecer de="giro" atraso={0.2}>
            <img className="flutuar sm:max-w-[550px] w-full" src="/Main Hero.png" alt="" />
          </Aparecer>
        </div>
      </div>
    </section>
  );
}

export default HeroArea;
