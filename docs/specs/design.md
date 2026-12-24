# Design e animações

## Identidade (manter)

Fundo quase preto, gradientes de verde, "bolhas" desfocadas ao fundo, cantos arredondados, header translúcido.

## Cores

Declaradas em `@theme` no `src/index.css`; use pelo nome.

| Token | Valor | Uso |
|---|---|---|
| `fundo` | `#060B0A` | fundo das páginas |
| `verde-escuro` | `#35605A` | início dos gradientes |
| `verde` | `#88B876` | cor de ação |
| `verde-claro` | `#CDEB85` | destaque e hover |
| `verde-palido` | `#DBEAB5` | títulos e menu |
| `texto` | `#F8F8F8` | texto principal |
| `texto-suave` | `#A7A7A7` | texto secundário |
| `borda` | `#444444` | bordas |
| `cartao` | `#2E3A2F` | cartões |
| `link` | `#51A2FF` | link "Site Demo" |

## Tipografia e layout

- Fonte: Inter, carregada no `index.html`.
- Mobile primeiro, com os breakpoints padrão do Tailwind.
- Raios: 10 px (botões pequenos), 15 px (cartões e campos).

## Animações

Objetivo: dar vida sem atrasar a leitura.

- Em animações novas, animar só `transform` e `opacity`.
- Microinterações: 150–300 ms. Entrada de itens: 400–700 ms, em cascata, repetindo quando o item volta para a tela.
- Respeitar `prefers-reduced-motion` em toda animação, inclusive nas existentes (bolhas e texto digitando).
- O conteúdo nunca depende da animação para aparecer.
- Entrada de itens: componente `Aparecer` (biblioteca Motion, aprovada). Efeitos simples continuam em CSS.

## Acessibilidade

- Tudo que é clicável é `<a>` ou `<button>`, com foco visível.
- Imagens com `alt` que descreve o conteúdo; decorativas com `alt=""`.
- Um único `<h1>` por página.
