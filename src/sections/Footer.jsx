import Botao from "../components/Botao";
import SetaCimaIcon from "../components/icons/SetaCimaIcon";
import LinkSecao from "../components/LinkSecao";
import links from "../data/links.json";
import { menu } from "../data/conteudo";

function voltarAoTopo() {
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: semMovimento ? "instant" : "smooth" });
}

function Footer() {
  return (
    <footer className="border-t border-borda-suave px-6 py-7 text-texto-suave lg:pt-[27px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 lg:grid lg:grid-cols-[1fr_520px_1fr] lg:gap-x-0 lg:gap-y-9">
        <p className="degrade text-[18px] leading-[22px] font-bold lg:justify-self-start lg:text-[20px] lg:leading-6">
          Artur Tribeck
        </p>
        <nav aria-label="Rodapé" className="w-full">
          <ul className="flex flex-wrap justify-center gap-x-[18px] gap-y-2.5 text-[14px] leading-[17px] lg:flex-nowrap lg:justify-between lg:text-[15px] lg:leading-[18px]">
            {menu.map((item) => (
              <li key={item.id}>
                <LinkSecao secao={item.id} className="transition-colors duration-200 hover:text-destaque">
                  {item.nome}
                </LinkSecao>
              </li>
            ))}
          </ul>
        </nav>
        <Botao
          onClick={voltarAoTopo}
          className="h-[42px]! w-[170px] max-lg:text-[14px] lg:w-[158px] lg:justify-self-end lg:bg-painel"
        >
          Voltar ao topo
          <SetaCimaIcon className="size-[17px] lg:size-[18px]" />
        </Botao>
        <p className="text-center text-[11px] leading-[18px] lg:col-span-3 lg:text-[13px] lg:leading-4">
          ©{new Date().getFullYear()} - Todos os direitos são reservados. Desenvolvido por{" "}
          <a
            href={links.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Artur Tribeck
          </a>{" "}
          em React.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
