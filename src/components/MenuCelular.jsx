import { menu } from "../data/conteudo";
import MenuItem from "./MenuItem";
import RedesSociais from "./RedesSociais";

// Menu de tela cheia do celular. Entra deslizando da direita.
function MenuCelular({ aberto, ativo, aoEscolher }) {
  return (
    <div
      id="menu-celular"
      inert={!aberto}
      className={`fixed inset-0 h-dvh overflow-y-auto overscroll-contain bg-fundo pt-17 transition-[translate,visibility] duration-500 ease-in-out motion-reduce:transition-none lg:hidden ${
        aberto ? "visible translate-x-0" : "invisible translate-x-full"
      }`}
    >
      <nav aria-label="Menu">
        <ul className="flex flex-col items-center gap-[34px] py-[70px]">
          {menu.map((item) => (
            <MenuItem
              key={item.id}
              item={item}
              ativo={item.id === ativo}
              onClick={aoEscolher}
            />
          ))}
        </ul>
      </nav>
      <div className="flex justify-center gap-6 py-5">
        <RedesSociais />
      </div>
    </div>
  );
}

export default MenuCelular;
