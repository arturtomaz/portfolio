import Aparecer from "../components/Aparecer";
import CodigoIcon from "../components/icons/CodigoIcon";
import CurriculoIcon from "../components/icons/CurriculoIcon";
import SectionTitle from "../components/SectionTitle";

function About() {
  return (
    <section
      id="about"
      className="h-fit flex flex-col items-center pb-[80px] sm:pb-[140px]"
    >
      <SectionTitle nome="Sobre Mim" />
      <h2 className="text-center text-[15px] sm:text-[18px] font-medium text-texto-suave">
        Conheça um pouco da minha trajetória profissional e pessoal.
      </h2>
      <div className="w-[95%] flex flex-col lg:flex-row items-center mt-10 gap-8">
        <Aparecer de="giro" className="flex-2 max-w-[500px]">
        <div className="overflow-hidden rounded-full">
          <img
            loading="lazy"
            className="w-full h-full aspect-square object-cover scale-115"
            src="/quantum-computer.jpg"
            alt="Artur Tribeck em frente ao prédio de Ciência da Computação"
          />
        </div>
        </Aparecer>
        <div className="flex flex-col flex-3 items-center gap-5 text-[15px] sm:text-[18px]">
          <div className="flex flex-col gap-5 indent-8 font-light leading-normal sm:leading-8 text-center lg:text-justify">
            <Aparecer de="direita">
            <p>
              Olá👋, me chamo Artur Tribeck e sou um Desenvolvedor Web. Atuo
              acompanhando todo o processo desde o levantamento de demandas até
              a entrega de soluções personalizadas para clientes. Participo de
              reuniões de alinhamento para garantir a organização e o bom
              andamento dos projetos em equipe, sempre focando em entender as
              necessidades e propor melhorias eficazes.
            </p>
            </Aparecer>
            <Aparecer de="direita" atraso={0.15}>
            <p>
              Sou proativo, com facilidade para aprender e aplicar novas
              ferramentas, buscando resolver desafios com eficiência e colaborar
              para o crescimento coletivo. Minha experiência inclui automação de
              processos e desenvolvimento de aplicações reais. Meu objetivo é
              contribuir com equipes que valorizam qualidade, inovação e impacto
              real.
            </p>
            </Aparecer>
          </div>
          <Aparecer atraso={0.3}>
          <div className="flex gap-2 sm:gap-5 font-medium text-[13px] sm:text-[15px]">
            <a
              className="group"
              href="https://drive.google.com/file/d/1e9SljTrlV5b4MrseF0tJ_TV-j6aqHONR/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex items-center gap-1 bg-verde py-2 px-2 sm:py-3 sm:px-4 rounded-[10px] group-hover:scale-105 transition-all duration-300">
                <CurriculoIcon className="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px]" />

                <p>Meu currículo</p>
              </div>
            </a>
            <a href="#projects" className="group">
              <div className="flex items-center gap-1 py-2 px-2 sm:py-3 sm:px-4 rounded-[10px] border-solid border-[1px] border-verde text-verde group-hover:scale-105 transition-all duration-300">
                <CodigoIcon className="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px]" />

                <p>Meus projetos</p>
              </div>
            </a>
          </div>
          </Aparecer>
        </div>
      </div>
    </section>
  );
}

export default About;
