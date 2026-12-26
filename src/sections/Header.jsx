import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import ArturTribeck from "../components/ArturTribeck";
import BarraProgresso from "../components/BarraProgresso";
import BotaoTema from "../components/BotaoTema";
import MenuCelular from "../components/MenuCelular";
import MenuItem from "../components/MenuItem";
import RedesSociais from "../components/RedesSociais";
import FecharIcon from "../components/icons/FecharIcon";
import MenuIcon from "../components/icons/MenuIcon";
import { menu, temProjetos } from "../data/conteudo";

const SECOES = ["home", "experience", "projects", "stack", "about", "contact"];
const COMPUTADOR = "(width >= 64rem)";

// Id do item do menu que corresponde ao que está na tela.
function useSecaoAtiva() {
  const { pathname } = useLocation();
  const naHome = pathname === "/";
  const [secao, setSecao] = useState("home");

  useEffect(() => {
    if (!naHome) return;
    let quadro = 0;

    // Vale a última seção que já passou de 40% da tela; no fim da página, a última.
    const medir = () => {
      quadro = 0;
      const secoes = SECOES.map((id) => document.getElementById(id)).filter(Boolean);
      const noFim =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const linha = window.innerHeight * 0.4;
      const atual = noFim
        ? secoes.at(-1)
        : secoes.findLast((elemento) => elemento.getBoundingClientRect().top <= linha);
      if (atual) setSecao(atual.id);
    };
    const agendar = () => {
      quadro ||= requestAnimationFrame(medir);
    };

    agendar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [naHome]);

  // Stack não está no menu: conta como o item que vem antes dela.
  if (naHome && secao === "stack") return temProjetos ? "projects" : "experience";
  if (naHome) return secao;
  return pathname.startsWith("/projetos/") ? "projects" : null;
}

function assinarRolagem(avisar) {
  window.addEventListener("scroll", avisar, { passive: true });
  return () => window.removeEventListener("scroll", avisar);
}

const lerRolagem = () => window.scrollY > 0;

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenu = useRef(null);
  const ativo = useSecaoAtiva();
  const rolou = useSyncExternalStore(assinarRolagem, lerRolagem);
  const fechar = () => setMenuAberto(false);

  useEffect(() => {
    if (!menuAberto) return;

    const raiz = document.documentElement;
    const computador = window.matchMedia(COMPUTADOR);
    const fecharMenu = () => setMenuAberto(false);
    const aoTeclar = (evento) => {
      if (evento.key !== "Escape") return;
      fecharMenu();
      botaoMenu.current?.focus();
    };
    const aoMudarLargura = () => {
      if (computador.matches) fecharMenu();
    };

    raiz.style.overflow = "hidden";
    window.addEventListener("keydown", aoTeclar);
    window.addEventListener("popstate", fecharMenu);
    computador.addEventListener("change", aoMudarLargura);
    return () => {
      raiz.style.overflow = "";
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("popstate", fecharMenu);
      computador.removeEventListener("change", aoMudarLargura);
    };
  }, [menuAberto]);

  // O menu cobre a página: se o foco sair do header, ele fecha.
  const aoPerderFoco = (evento) => {
    const destino = evento.relatedTarget;
    if (destino && !evento.currentTarget.contains(destino)) fechar();
  };

  return (
    <header className="sticky top-0 z-50" onBlur={aoPerderFoco}>
      <div className="relative z-10 flex h-17 items-center justify-between px-6 lg:h-19 lg:px-12">
        {/* No topo da página o fundo some, para as bolhas passarem sem emenda. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 bg-fundo/50 backdrop-blur-2xl transition-opacity duration-300 motion-reduce:transition-none ${
            rolou ? "opacity-100" : "opacity-0"
          }`}
        />

        <ArturTribeck onClick={fechar} />

        <nav aria-label="Principal" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex gap-12">
            {menu.map((item) => (
              <MenuItem key={item.id} item={item} ativo={item.id === ativo} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3.5 lg:gap-7">
          <BotaoTema />
          <div className="hidden gap-7 lg:flex">
            <RedesSociais />
          </div>
          <button
            ref={botaoMenu}
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            className="brilho-icone flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] bg-superficie text-texto lg:hidden"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-celular"
          >
            {menuAberto ? <FecharIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>

        {rolou && !menuAberto && <BarraProgresso />}
      </div>

      <MenuCelular aberto={menuAberto} ativo={ativo} aoEscolher={fechar} />
    </header>
  );
}

export default Header;
