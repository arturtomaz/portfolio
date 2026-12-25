import links from "../data/links.json";
import GitHubIcon from "./icons/GitHubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";

const redes = [
  { nome: "LinkedIn", href: links.linkedin.url, Icone: LinkedinIcon },
  { nome: "GitHub", href: links.github.url, Icone: GitHubIcon },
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
        <Icone className="h-5 w-5" />
      </a>
    );
  });
}

export default RedesSociais;
