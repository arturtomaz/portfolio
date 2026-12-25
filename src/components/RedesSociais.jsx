import links from "../data/links.json";
import GitHubIcon from "./icons/GitHubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import LinkedinQuadradoIcon from "./icons/LinkedinQuadradoIcon";

// No menu do celular, o design usa o LinkedIn quadrado; no computador, só as letras,
// maiores para compensar a margem interna do desenho.
function LinkedinDoTamanho() {
  return (
    <>
      <LinkedinQuadradoIcon className="h-5 w-5 shrink-0 lg:hidden" />
      <LinkedinIcon className="hidden h-[27px] w-[27px] shrink-0 lg:block" />
    </>
  );
}

const redes = [
  { nome: "LinkedIn", href: links.linkedin.url, Icone: LinkedinDoTamanho },
  { nome: "GitHub", href: links.github.url, Icone: GitHubIcon, tamanho: "h-5 w-5 shrink-0 lg:h-[22px] lg:w-[22px]" },
];

function RedesSociais() {
  return redes.map((rede) => {
    const Icone = rede.Icone;

    return (
      <a
        key={rede.nome}
        href={rede.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={rede.nome}
        className="brilho-icone flex h-9 w-9 items-center justify-center rounded-[10px] bg-superficie text-texto lg:rounded-[5px]"
      >
        <Icone className={rede.tamanho} />
      </a>
    );
  });
}

export default RedesSociais;
