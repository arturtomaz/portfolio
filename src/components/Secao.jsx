import SectionTitle from "./SectionTitle";

// Moldura de uma seção da Home: âncora, título e largura do conteúdo.
function Secao({
  id,
  titulo,
  subtitulo,
  largura = "max-w-[1100px]",
  className = "pb-20 lg:pb-[140px]",
  children,
}) {
  return (
    <section id={id} className={`relative px-6 ${className}`}>
      <SectionTitle nome={titulo} subtitulo={subtitulo} />
      <div className={`mx-auto w-full ${largura}`}>{children}</div>
    </section>
  );
}

export default Secao;
