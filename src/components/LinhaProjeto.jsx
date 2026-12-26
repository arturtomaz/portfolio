import Aparecer from "./Aparecer";

const PASSOS = [
  { campo: "problema", titulo: "O problema" },
  { campo: "oQueFiz", titulo: "O que eu fiz" },
  { campo: "resultado", titulo: "Resultado" },
];

// Os três passos do projeto: linha vertical no celular, horizontal no computador.
function LinhaProjeto({ projeto }) {
  const passos = PASSOS.filter(({ campo }) => projeto[campo]);
  if (passos.length === 0) return null;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[7px] hidden h-0.5 bg-linear-to-r from-(--degrade-1) via-(--degrade-2) to-(--degrade-3) lg:block"
      />
      <ol className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-x-12">
        {passos.map(({ campo, titulo }, indice) => (
          <li
            key={campo}
            className="group/passo relative min-h-[150px] pl-[34px] last:min-h-[120px] lg:pt-[30px] lg:pl-0 lg:last:min-h-[150px]"
          >
            <span
              aria-hidden="true"
              className="absolute top-4 bottom-0 left-[7px] w-0.5 bg-verde group-last/passo:hidden lg:hidden"
            />
            <span
              aria-hidden="true"
              className="absolute top-1 left-0 size-4 rounded-full bg-realce shadow-(--brilho-botao) lg:top-0"
            />
            <Aparecer atraso={indice * 0.12}>
              <div className="flex flex-col gap-2 lg:gap-3.5">
                <h2 className="text-[19px] leading-[23px] font-semibold lg:text-[22px] lg:leading-[27px]">
                  {titulo}
                </h2>
                <p className="text-[14px] leading-[23px] text-texto-suave lg:text-[15px] lg:leading-[26px]">
                  {projeto[campo]}
                </p>
              </div>
            </Aparecer>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default LinhaProjeto;
