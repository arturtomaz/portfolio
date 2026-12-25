// A borda conta na largura, então a margem interna tem 1 px a menos que no design.
const tamanhos = {
  pequena: "h-[30px] px-[13px] text-[13px]",
  media: "h-[30px] px-[13px] text-[13px] lg:h-[34px] lg:px-[17px] lg:text-[14px]",
  grande:
    "h-[30px] px-[13px] text-[13px] lg:h-[38px] lg:px-5 lg:text-[15px] lg:font-light",
};

function Etiqueta({ children, tamanho = "pequena" }) {
  return (
    <span
      className={`inline-flex items-center rounded-[20px] border border-borda bg-etiqueta whitespace-nowrap text-texto ${tamanhos[tamanho]}`}
    >
      {children}
    </span>
  );
}

export default Etiqueta;
