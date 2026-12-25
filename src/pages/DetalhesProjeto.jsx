import { useParams } from "react-router-dom";
import portfolio_data from "../data/portfolio_data.json";

function DetalhesProjeto() {
  const { id } = useParams();
  const projeto = portfolio_data.projetos.find((p) => String(p.id) === id);

  return (
    <h1 className="px-6 py-20 text-center text-[34px]">
      {projeto ? projeto.nome : "Projeto não encontrado."}
    </h1>
  );
}

export default DetalhesProjeto;
