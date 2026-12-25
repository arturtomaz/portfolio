import LinkSecao from "./LinkSecao";

// No computador, o degradê do item ativo muda com o tema (light-dark: claro, escuro).
const ATIVO =
  "degrade font-semibold lg:bg-[linear-gradient(to_right,light-dark(var(--degrade-1),var(--degrade-2)),light-dark(var(--degrade-2),color-mix(in_srgb,var(--degrade-2),var(--degrade-3))),var(--degrade-3))]";
const INATIVO =
  "font-medium text-texto-suave transition-colors duration-300 hover:text-texto lg:font-normal";

function MenuItem({ item, ativo, onClick }) {
  return (
    <li>
      <LinkSecao
        secao={item.id}
        onClick={onClick}
        aria-current={ativo ? "location" : undefined}
        className={`block text-[24px] leading-[29px] whitespace-nowrap lg:text-[16px] lg:leading-5 ${
          ativo ? ATIVO : INATIVO
        }`}
      >
        {item.nome}
      </LinkSecao>
    </li>
  );
}

export default MenuItem;
