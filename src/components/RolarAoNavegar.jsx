import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Leva até a âncora do endereço ou ao topo quando a página muda.
function RolarAoNavegar() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();
  const anterior = useRef(pathname);

  useEffect(() => {
    const mudouDePagina = anterior.current !== pathname;
    anterior.current = pathname;

    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: mudouDePagina ? "instant" : "auto" });
    } else if (mudouDePagina && tipo !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, tipo]);

  return null;
}

export default RolarAoNavegar;
