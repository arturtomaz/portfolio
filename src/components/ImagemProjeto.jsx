// Imagem de um projeto. Sem arquivo, mostra o espaço reservado.
// Tamanho, raio e sombra vêm de `className`.
function ImagemProjeto({
  projeto,
  arquivo,
  alt = "",
  reserva = "Imagem do projeto",
  ajuste = "object-contain",
  className = "",
}) {
  return (
    <span
      className={`relative flex items-center justify-center overflow-hidden bg-imagem text-texto-suave ${className}`}
    >
      {arquivo ? (
        <img
          src={`/projects-images/${projeto.caminho}/${arquivo}`}
          alt={alt}
          loading="lazy"
          className={`absolute inset-0 size-full ${ajuste}`}
        />
      ) : (
        reserva
      )}
    </span>
  );
}

export default ImagemProjeto;
