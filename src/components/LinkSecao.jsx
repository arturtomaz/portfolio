import { Link } from "react-router-dom";

// Link para uma seção da Home. Funciona em qualquer página.
function LinkSecao({ secao, children, ...resto }) {
  return (
    <Link to={{ pathname: "/", hash: `#${secao}` }} {...resto}>
      {children}
    </Link>
  );
}

export default LinkSecao;
