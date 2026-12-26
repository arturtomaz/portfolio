import SetaDiagonalIcon from "./icons/SetaDiagonalIcon";

// Cartão com link externo para uma rede ou para o currículo.
function AtalhoContato({ href, titulo, rotulo, icone }) {
  const Icone = icone;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-[66px] items-center gap-3.5 rounded-[14px] border border-borda-suave bg-superficie px-[15px] transition-colors duration-200 hover:border-verde lg:h-[76px] lg:gap-[18px] lg:rounded-[15px] lg:bg-painel lg:px-[21px]"
    >
      <Icone className="size-6 shrink-0 text-destaque lg:size-7" />
      <span className="flex min-w-0 grow flex-col gap-[3px] lg:gap-1">
        <span className="text-[15px] leading-[18px] font-semibold text-texto lg:text-[16px] lg:leading-[19px]">
          {titulo}
        </span>
        <span className="truncate text-[12px] leading-[15px] text-texto-suave lg:text-[13px] lg:leading-4">
          {rotulo}
        </span>
      </span>
      <SetaDiagonalIcon className="size-[18px] shrink-0 text-texto-suave lg:size-5" />
    </a>
  );
}

export default AtalhoContato;
