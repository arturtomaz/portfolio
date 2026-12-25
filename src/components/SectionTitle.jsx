import Aparecer from "./Aparecer";

function SectionTitle({ nome, subtitulo }) {
  return (
    <Aparecer de="zoom">
      <div className="flex flex-col gap-1.5 text-center lg:gap-2">
        <h2 className="degrade text-[34px] leading-[44px] font-semibold lg:mx-auto lg:w-fit lg:text-[50px] lg:leading-[66px]">
          {nome}
        </h2>
        <p className="text-[14px] leading-[21px] font-medium text-texto-suave lg:relative lg:top-0.5 lg:text-[18px] lg:leading-[22px]">
          {subtitulo}
        </p>
      </div>
    </Aparecer>
  );
}

export default SectionTitle;
