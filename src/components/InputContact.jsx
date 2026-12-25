// Campo obrigatório do formulário de contato. Com `multilinha`, vira área de texto.
function InputContact({ multilinha = false, ...props }) {
  const Campo = multilinha ? "textarea" : "input";
  const altura = multilinha
    ? "h-[150px] resize-none py-[13px] lg:h-[210px] lg:py-3.5"
    : "h-[50px] lg:h-[54px]";

  return (
    <Campo
      className={`block w-full rounded-[14px] border border-borda-suave bg-campo px-[17px] text-[14px] text-texto transition-colors duration-200 placeholder:text-texto-suave hover:border-verde-claro focus:outline-2 focus:outline-verde lg:rounded-[15px] lg:px-[23px] lg:text-[15px] ${altura}`}
      required
      {...props}
    />
  );
}

export default InputContact;
