import LinkSecao from "./LinkSecao";

function ArturTribeck({ onClick }) {
  return (
    <LinkSecao
      secao="home"
      onClick={onClick}
      className="degrade text-[17px] font-bold whitespace-nowrap transition-opacity duration-300 hover:opacity-80 bg-(image:--degrade-logo) lg:text-[20px] lg:leading-6"
    >
      Artur Tribeck
    </LinkSecao>
  );
}

export default ArturTribeck;
