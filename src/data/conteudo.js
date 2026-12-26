import menuCompleto from "./menu.json";
import portfolio_data from "./portfolio_data.json";

// Projeto com `provisorio: true` ainda não tem conteúdo e fica fora do site.
export const projetos = portfolio_data.projetos.filter((projeto) => !projeto.provisorio);

// Sem projeto em destaque, a seção Projetos e os links para ela somem.
export const destaques = projetos.filter((projeto) => projeto.destaque);
export const temProjetos = destaques.length > 0;

export const menu = menuCompleto.filter((item) => item.id !== "projects" || temProjetos);
