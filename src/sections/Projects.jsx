import Bolha from "../components/Bolha";
import Projeto from "../components/Projeto";
import Secao from "../components/Secao";
import portfolio_data from "../data/portfolio_data.json";

const destaques = portfolio_data.projetos.filter((projeto) => projeto.destaque);

function Projects() {
  return (
    <Secao
      id="projects"
      titulo="Projetos"
      subtitulo="Alguns trabalhos que mostram como eu resolvo problemas."
    >
      <Bolha className="top-[457px] -right-[145px] lg:hidden" />
      <div className="mt-[68px] flex flex-col gap-[68px] lg:mt-12 lg:gap-[72px]">
        {destaques.map((projeto, indice) => (
          <Projeto key={projeto.id} projeto={projeto} invertido={indice % 2 === 1} />
        ))}
      </div>
    </Secao>
  );
}

export default Projects;
