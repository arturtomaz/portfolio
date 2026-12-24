import EmailIcon from "./icons/EmailIcon";
import GitHubIcon from "./icons/GitHubIcon";
import LinkExternoIcon from "./icons/LinkExternoIcon";

const icones = {
  newtab: LinkExternoIcon,
  mail: EmailIcon,
  github: GitHubIcon,
};

function BotaoHero({ nome, link, icon, outLink }) {
  const Icone = icones[icon];

  return (
    <a href={link ? `#${link}` : `${outLink}`} target={link ? undefined : "_blank"} rel={link ? undefined : "noopener noreferrer"} className="gradient-shadow">
      <h1 className="text-[15px] bg-fundo rounded-[10px] py-2 px-6 sm:px-10 flex justify-center items-center gap-1">
        {nome}
        {Icone && <Icone className="w-[16px] h-[16px]" />}
      </h1>
    </a>
  );
}

export default BotaoHero;
