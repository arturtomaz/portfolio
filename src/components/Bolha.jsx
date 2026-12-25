// Bolha discreta e parada na página. Posição e tamanho vêm de `className`.
function Bolha({ className = "" }) {
  return <div aria-hidden="true" className={`bolha ${className}`} />;
}

export default Bolha;
