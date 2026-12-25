import { Link } from "react-router-dom";
import LinkSecao from "./LinkSecao";

const BASE =
  "brilho inline-flex h-[46px] items-center justify-center gap-2 rounded-[10px] bg-superficie text-[15px] text-texto lg:h-[38px]";

// Botão com o brilho verde. Use um destino: `secao` (Home), `para` (rota),
// `href` (site externo) ou `onClick`. Sem destino, só ocupa o lugar e não reage ao mouse.
function Botao({ secao, para, href, onClick, className = "", children, ...resto }) {
  const classes = `${BASE} ${className}`;

  if (secao) {
    return (
      <LinkSecao secao={secao} className={classes} onClick={onClick} {...resto}>
        {children}
      </LinkSecao>
    );
  }
  if (para) {
    return (
      <Link to={para} className={classes} onClick={onClick} {...resto}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
        {...resto}
      >
        {children}
      </a>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={`${classes} cursor-pointer`} onClick={onClick} {...resto}>
        {children}
      </button>
    );
  }
  return (
    <span className={`${classes} pointer-events-none`} {...resto}>
      {children}
    </span>
  );
}

export default Botao;
