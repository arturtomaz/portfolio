function TecnologiaHero(props) {
  return (
    <div className="py-2 px-5 bg-texto/10 rounded-[20px] border-borda border-[1px] hover:bg-white/14 transition-colors duration-200 cursor-default">
      <h1 className="font-light text-[15px] text-texto">{props.nome}</h1>
    </div>
  );
}

export default TecnologiaHero;
