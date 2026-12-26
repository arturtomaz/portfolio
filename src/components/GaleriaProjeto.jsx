import { useState } from "react";
import ImagemProjeto from "./ImagemProjeto";

const TELAS_RESERVADAS = ["Tela 1", "Tela 2", "Tela 3", "Tela 4"];

// Imagem grande e miniaturas. Num projeto provisório, as telas são só espaços reservados.
function GaleriaProjeto({ projeto }) {
  const [ativa, setAtiva] = useState(0);
  const { nome, imagens, provisorio } = projeto;
  const telas = provisorio ? TELAS_RESERVADAS : imagens;

  return (
    <div className="flex flex-col gap-6">
      <ImagemProjeto
        projeto={projeto}
        arquivo={provisorio ? undefined : imagens[ativa]}
        alt={`${nome}, tela ${ativa + 1}`}
        className="aspect-video shadow-(--brilho-tela) w-full rounded-[15px] text-[13px] lg:text-[14px]"
      />

      {telas.length > 1 && (
        <div className="flex flex-wrap justify-center gap-[9px] lg:gap-4">
          {telas.map((tela, indice) => (
            <button
              key={tela}
              type="button"
              onClick={() => setAtiva(indice)}
              aria-label={`Mostrar tela ${indice + 1} de ${nome}`}
              aria-pressed={indice === ativa}
              className={`flex aspect-[25/16] w-[calc((100%-27px)/4)] cursor-pointer overflow-hidden rounded-[8px] border-2 bg-imagem lg:aspect-video lg:w-[calc((100%-48px)/4)] lg:rounded-[10px] ${
                indice === ativa ? "border-verde" : "border-transparent"
              }`}
            >
              <ImagemProjeto
                projeto={projeto}
                arquivo={provisorio ? undefined : tela}
                reserva={`Tela ${indice + 1}`}
                ajuste="object-cover object-top"
                className="size-full text-[10px] lg:text-[11px]"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GaleriaProjeto;
