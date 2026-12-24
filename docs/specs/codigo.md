# Código

Regras para código novo ou reescrito. O código antigo se ajusta nas tarefas do [roadmap](roadmap.md), não de passagem.

## Componentes

- Um componente por arquivo, `export default`, nome do arquivo igual ao do componente.
- Props desestruturadas: `function Projeto({ projeto })`.
- Ícones são componentes JSX em `src/components/icons/`. Nada de SVG em string nem `dangerouslySetInnerHTML`.
- Trecho repetido duas vezes vira componente ou lista de dados.
- `key` usa um identificador estável, não o índice.

## Dados

- Conteúdo (projetos, certificados, tecnologias, links) fica em `src/data/`, não no JSX.
- `id` é único dentro de cada lista.
- Todo projeto tem: `id`, `nome`, `descricao`, `tecnologias`, `deploy`, `github`, `caminho`, `imagens`.

## Estilo

- Tailwind no JSX. CSS em `index.css` só para o que o Tailwind não faz bem (keyframes, pseudo-elementos).
- Cores pelos tokens de [design.md](design.md).

## Geral

- Nomes do domínio em português, como já está.
- Sem código comentado nem arquivos sem uso.
- Links externos com `target="_blank"` e `rel="noopener noreferrer"`.
- Imagens em `public/` sem espaços no nome e comprimidas (meta: até 300 KB).

## Pronto significa

1. `npm run lint` e `npm run build` sem erros.
2. Conferido no navegador em 375 px e 1440 px, sem erro no console.
3. Só os arquivos da tarefa mudaram.
