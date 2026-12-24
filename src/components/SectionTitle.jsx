import Aparecer from "./Aparecer";
function SectionTitle(props) {
  return (
    <Aparecer de="zoom">
      <h1 className="font-semibold text-[40px] sm:text-[50px] bg-gradient-to-r from-verde-escuro via-verde to-verde-claro text-transparent bg-clip-text">{props.nome}</h1>
    </Aparecer>
  );
}

export default SectionTitle;
