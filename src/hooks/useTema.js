import { useSyncExternalStore } from "react";

const CHAVE = "tema";
const ouvintes = new Set();

const lerTema = () =>
  document.documentElement.dataset.tema === "claro" ? "claro" : "escuro";

function assinar(avisar) {
  ouvintes.add(avisar);
  return () => ouvintes.delete(avisar);
}

function alternarTema() {
  const novo = lerTema() === "claro" ? "escuro" : "claro";
  document.documentElement.dataset.tema = novo;
  try {
    localStorage.setItem(CHAVE, novo);
  } catch {
    // Sem acesso ao armazenamento, o tema vale só até recarregar.
  }
  ouvintes.forEach((avisar) => avisar());
}

// O tema inicial é aplicado no index.html, antes de a página aparecer.
function useTema() {
  const tema = useSyncExternalStore(assinar, lerTema);
  return { tema, alternarTema };
}

export default useTema;
