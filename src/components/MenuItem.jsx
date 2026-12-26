import LinkSecao from "./LinkSecao";

const ATIVO = "degrade bg-(image:--degrade-menu) font-semibold";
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
