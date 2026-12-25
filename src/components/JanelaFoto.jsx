import useJanela from "../hooks/useJanela";
import useTema from "../hooks/useTema";
import FecharIcon from "./icons/FecharIcon";
import SetaDireitaIcon from "./icons/SetaDireitaIcon";
import SetaEsquerdaIcon from "./icons/SetaEsquerdaIcon";

const BOTAO =
  "brilho-icone flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-superficie text-texto";

// Janela com a foto ampliada. `indice` é a foto aberta, ou null quando fechada.
function JanelaFoto({ fotos, indice, aoMudar }) {
  const aberta = indice !== null;
  const janela = useJanela(aberta, () => aoMudar(null));
  const { tema } = useTema();
  const foto = aberta ? fotos[indice] : null;
  const andar = (passo) => aoMudar((indice + passo + fotos.length) % fotos.length);

  return (
    <dialog
      {...janela}
      aria-label="Foto ampliada"
      onKeyDown={(evento) => {
        if (evento.key === "ArrowLeft") andar(-1);
        if (evento.key === "ArrowRight") andar(1);
      }}
      className={`m-auto w-[min(1100px,calc(100vw-48px),calc((100dvh-190px)*1.5))] max-w-none overflow-visible bg-transparent text-texto transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none starting:scale-95 starting:opacity-0 ${
        tema === "claro" ? "backdrop:bg-[#0f1a16e0]" : "backdrop:bg-[#000000d9]"
      }`}
    >
      {foto && (
        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => aoMudar(null)}
            aria-label="Fechar"
            className={`${BOTAO} self-end`}
          >
            <FecharIcon className="size-5" />
          </button>
          {/* A miniatura fica por baixo enquanto a foto grande carrega. */}
          <img
            key={foto.src}
            src={foto.grande}
            alt={foto.alt}
            width={1600}
            height={1067}
            style={{ backgroundImage: `url(${foto.src})` }}
            className="brilho-foto aspect-3/2 w-full rounded-[15px] bg-cover bg-center object-cover"
          />
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => andar(-1)}
              aria-label="Foto anterior"
              className={BOTAO}
            >
              <SetaEsquerdaIcon className="size-5" />
            </button>
            <p aria-live="polite" className="text-[14px] text-[#f8f8f8]">
              {indice + 1} de {fotos.length}
            </p>
            <button
              type="button"
              onClick={() => andar(1)}
              aria-label="Próxima foto"
              className={BOTAO}
            >
              <SetaDireitaIcon className="size-5" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default JanelaFoto;
