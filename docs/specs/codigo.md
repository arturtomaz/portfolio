# Código

Regras para código novo ou reescrito. O código antigo se ajusta nas tarefas do [roadmap](roadmap.md), não de passagem.

## Componentes

- Um componente por arquivo, `export default`, nome do arquivo igual ao do componente.
- Props desestruturadas: `function Projeto({ projeto })`.
- Ícones são componentes JSX em `src/components/icons/`. Nada de SVG em string nem `dangerouslySetInnerHTML`.
- Trecho repetido duas vezes vira componente ou lista de dados.
- `key` usa um identificador estável, não o índice.

## Dados

- Conteúdo fica em `src/data/`, não no JSX:
  - `portfolio_data.json`: `projetos`, `experiencias` e `stack`
  - `menu.json`: itens do menu (o `id` é a âncora da seção)
  - `conteudo.js`: o que está publicado (`projetos`, `destaques`, `menu`); os componentes leem daqui, não direto do JSON
  - `links.json`: redes, currículo e formulário
- `id` é único dentro de cada lista.
- Todo projeto tem: `id`, `nome`, `destaque`, `descricao`, `tecnologias`, `deploy`, `github`, `caminho`, `imagens`, `problema`, `oQueFiz`, `resultado`.
- `provisorio: true` marca um projeto ainda sem conteúdo: ele fica fora do site. Sem nenhum projeto em destaque publicado, a seção Projetos e os links para ela somem (`conteudo.js`). Ao preencher, apague o campo e tudo volta.
- Botão de site ou GitHub sem link não aparece.
- `experiencias`: `id`, `cargo`, `empresa`, `periodo`, `descricao`, `foto`, `fotos` (cada uma com `src`, a miniatura, e `grande`, a que abre ao clicar); `logo: true` quando a imagem é um logo.
- `stack.principais` lista os `id` da grade; `stack.areas` tem todos os itens da janela. `iconeClaro` é opcional, para o tema claro.

## Navegação

- `Layout` põe Header e Footer em todas as páginas.
- Links para seções usam `LinkSecao` (ou `Botao` com `secao`), para funcionar também fora da Home.
- Âncoras: `home`, `experience`, `projects`, `stack`, `about`, `contact`.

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
