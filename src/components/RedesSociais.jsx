import GitHubIcon from "./icons/GitHubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";

const redes = [
  { nome: "LinkedIn", href: "https://linkedin.com/in/arturtomaz", Icone: LinkedinIcon },
  { nome: "GitHub", href: "https://github.com/arturtomaz", Icone: GitHubIcon },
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
        className="gradient-shadow"
      >
        <Icone className="w-[35px] h-[35px] text-texto bg-fundo rounded-[5px]" />
      </a>
    );
  });
}

export default RedesSociais;
