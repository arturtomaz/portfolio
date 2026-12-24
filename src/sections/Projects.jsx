import Aparecer from "../components/Aparecer";
import { useState } from "react";
import BotaoPortfolio from "../components/BotaoPortfolio";
import SectionTitle from "../components/SectionTitle";
import Projeto from "../components/Projeto";
import Certificado from "../components/Certificado";
import portfolio_data from "../data/portfolio_data.json";
import Tecnologia from "../components/Tecnologia";

function Projects() {
  const [ativo, setAtivo] = useState("projetos");
  const listaProjetos = portfolio_data["projetos"];
  const listaCertificados = portfolio_data["certificados"];
  const listaTecnologias = portfolio_data["tecnologias"];
  return (
    <section
      id="projects"
      className="h-fit min-h-200 flex flex-col items-center pb-[80px] sm:pb-[140px]"
    >
      <SectionTitle nome="Portfólio" />
      <h2 className="text-center text-[15px] sm:text-[18px] font-medium text-texto-suave">
        Explore minha jornada através dos meus projetos, certificações e
        conhecimentos técnicos.
      </h2>
      {/* Botões */}
      <div className="mt-6 sm:mt-10 flex items-center justify-center gap-1 sm:gap-5 w-[95%] px-5 py-3 bg-texto/10 rounded-[15px] border-borda border-[1px]">
        <BotaoPortfolio
          nome="Projetos"
          ativo={ativo}
          onClick={() => setAtivo("projetos")}
        />
        <BotaoPortfolio
          nome="Certificados"
          ativo={ativo}
          onClick={() => setAtivo("certificados")}
        />
        <BotaoPortfolio
          nome="Tecnologias"
          ativo={ativo}
          onClick={() => setAtivo("tecnologias")}
        />
      </div>
      {/* Data Area */}
      <div className="mt-2 sm:mt-5 w-[95%] px-5 py-3">
        {/* Projetos */}
        <div
          className={`grid gap-5 
    ${
      ativo === "tecnologias"
        ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    }`}
        >
          {ativo === "projetos" &&
            listaProjetos.map((projeto, i) => (
              <Aparecer key={`projeto-${projeto.id}`} atraso={(i % 3) * 0.12}>
                <Projeto projeto={projeto} />
              </Aparecer>
            ))}
          {ativo === "certificados" && (
            <>
              {listaCertificados.map((certificado, i) => (
                <Aparecer key={`certificado-${certificado.id}`} de="zoom" atraso={(i % 3) * 0.12}>
                  <Certificado certificado={certificado} />
                </Aparecer>
              ))}
              {listaCertificados.length < 3 && (
                <div className="text-center text-[18px] mt-10">
                  Mais certificados em breve...
                </div>
              )}
            </>
          )}
          {ativo === "tecnologias" &&
            listaTecnologias.map((tecnologia, i) => (
              <Aparecer key={`tecnologia-${tecnologia.id}`} de="giro" atraso={(i % 6) * 0.07}>
                <Tecnologia nome={tecnologia.nome} icone={tecnologia.icone} />
              </Aparecer>
            ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
