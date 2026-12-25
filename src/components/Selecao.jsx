const ALCAS = {
  cantos: ["top-0 left-0", "top-0 left-full", "top-full left-0", "top-full left-full"],
  // Sem a do canto inferior direito, onde entra outra foto.
  foto: [
    "top-0 left-0",
    "top-0 left-1/2",
    "top-0 left-full",
    "top-1/2 left-0",
    "top-1/2 left-full",
    "top-full left-0",
    "top-full left-1/2",
  ],
};

// Caixa de seleção de editor de design: contorno verde e alças em volta do conteúdo.
function Selecao({ alcas = "cantos", tamanhoAlca = "size-2.5", className = "", children }) {
  return (
    <div className={`relative ${className}`}>
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 border border-verde" />
      {ALCAS[alcas].map((posicao) => (
        <span
          key={posicao}
          aria-hidden="true"
          className={`absolute -translate-x-1/2 -translate-y-1/2 border-2 border-verde-escuro bg-[color:light-dark(var(--color-fundo),var(--color-texto))] ${tamanhoAlca} ${posicao}`}
        />
      ))}
    </div>
  );
}

export default Selecao;
