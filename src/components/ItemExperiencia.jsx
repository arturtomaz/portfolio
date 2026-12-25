import { useState } from "react";
import Aparecer from "./Aparecer";
import JanelaFoto from "./JanelaFoto";

// Ponto da linha do tempo. O brilho muda entre os temas e não tem token próprio.
const pontoComum =
  "bg-verde shadow-[0_0_16px_color-mix(in_srgb,var(--color-verde-claro)_80%,transparent)] [[data-tema=claro]_&]:shadow-[0_0_14px_color-mix(in_srgb,var(--color-verde)_80%,transparent)]";
const pontoAceso =
  "bg-realce shadow-[0_0_20px_var(--color-verde-claro)] [[data-tema=claro]_&]:shadow-[0_0_18px_var(--color-verde)]";

// Uma experiência: foto redonda e texto. No computador, fica ao lado da linha do tempo.
// As fotos menores abrem ampliadas ao clicar.
function ItemExperiencia({ experiencia }) {
  const { cargo, empresa, periodo, descricao, foto, fotos, logo, destaque } =
    experiencia;
  const [fotoAberta, setFotoAberta] = useState(null);
  const moldura = `brilho-foto size-[180px] rounded-full lg:size-[260px] ${
    destaque ? "outline-3 -outline-offset-3 outline-verde" : ""
  }`;

  return (
    <li className="relative flex flex-col items-center gap-7 lg:flex-row lg:gap-12 lg:pl-[42px]">
      <span
        aria-hidden="true"
        className={`absolute top-1/2 -left-[7px] hidden size-4 -translate-y-1/2 rounded-full lg:block ${
          destaque ? pontoAceso : pontoComum
        }`}
      />

      <Aparecer de="zoom" className="shrink-0">
        {logo ? (
          <div className={`flex items-center justify-center bg-white ${moldura}`}>
            <img
              src={foto.src}
              alt={foto.alt}
              width={176}
              height={176}
              loading="lazy"
              className="size-[122px] object-cover lg:size-[176px]"
            />
          </div>
        ) : (
          <img
            src={foto.src}
            alt={foto.alt}
            width={260}
            height={260}
            loading="lazy"
            className={`object-cover ${moldura}`}
          />
        )}
      </Aparecer>

      <Aparecer atraso={0.15} className="w-full min-w-0 lg:flex-1">
        <div className="flex flex-col gap-3 text-center lg:gap-2.5 lg:text-left">
          <h3 className="text-[20px] leading-[27px] font-semibold text-texto lg:text-[30px] lg:leading-9">
            {cargo}
          </h3>
          <p className="flex flex-col gap-3 text-texto-suave lg:block lg:text-[14px] lg:leading-[18px]">
            <span className="text-[13px] leading-4 font-semibold text-destaque lg:text-[14px] lg:leading-[18px]">
              {empresa}
            </span>
            <span className="hidden lg:inline"> · </span>
            <span className="text-[12px] leading-[15px] lg:text-[14px] lg:leading-[18px]">
              {periodo}
            </span>
          </p>
          <p className="text-[14px] leading-[23px] text-texto lg:text-[17px] lg:leading-[30px] lg:font-light">
            {descricao}
          </p>
          {fotos.length > 0 && (
            <ul className="flex gap-3 lg:mt-1.5">
              {fotos.map((extra, indice) => (
                <li key={extra.src} className="min-w-0 flex-1 lg:flex-none">
                  <button
                    type="button"
                    onClick={() => setFotoAberta(indice)}
                    aria-label={`Ampliar foto: ${extra.alt}`}
                    className="block w-full cursor-zoom-in rounded-xl transition-transform duration-300 motion-safe:hover:scale-105 lg:w-[120px] lg:rounded-[15px]"
                  >
                    <img
                      src={extra.src}
                      alt=""
                      width={120}
                      height={84}
                      loading="lazy"
                      className="h-[72px] w-full rounded-[inherit] object-cover lg:h-[84px]"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Aparecer>

      {fotos.length > 0 && (
        <JanelaFoto fotos={fotos} indice={fotoAberta} aoMudar={setFotoAberta} />
      )}
    </li>
  );
}

export default ItemExperiencia;
