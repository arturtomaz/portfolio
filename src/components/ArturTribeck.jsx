import LinkSecao from "./LinkSecao";

// No computador escuro o degradê é invertido (light-dark: claro, escuro).
function ArturTribeck({ onClick }) {
  return (
    <LinkSecao
      secao="home"
      onClick={onClick}
      className="degrade text-[17px] font-bold whitespace-nowrap transition-opacity duration-300 hover:opacity-80 lg:bg-[linear-gradient(to_right,light-dark(var(--degrade-1),var(--degrade-3)),var(--degrade-2),light-dark(var(--degrade-3),var(--degrade-1)))] lg:text-[20px] lg:leading-6"
    >
      Artur Tribeck
    </LinkSecao>
  );
}

export default ArturTribeck;
