import Bolha from "../components/Bolha";
import ItemExperiencia from "../components/ItemExperiencia";
import Secao from "../components/Secao";
import { experiencias } from "../data/portfolio_data.json";

function Experiencia() {
  return (
    <Secao
      id="experience"
      titulo="Experiência"
      subtitulo="Por onde já passei e o que construí em cada lugar."
    >
      <Bolha className="top-[480px] -left-[180px] lg:hidden" />
      {/* Abaixo do lg a coluna é limitada para o texto não se esticar no tablet. */}
      <ol className="relative mx-auto mt-[68px] flex max-w-[480px] flex-col gap-[68px] lg:mt-12 lg:max-w-none lg:gap-[72px] lg:py-3 lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-0.5 lg:before:bg-linear-to-b lg:before:from-verde-claro lg:before:via-verde lg:before:to-verde-escuro">
        {experiencias.map((experiencia) => (
          <ItemExperiencia key={experiencia.id} experiencia={experiencia} />
        ))}
      </ol>
    </Secao>
  );
}

export default Experiencia;
