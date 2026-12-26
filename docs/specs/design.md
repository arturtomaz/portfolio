# Design e animações

O design aprovado é o do redesign de dezembro de 2026 (`site-portfolio.fig`, no OpenPencil). Ele manda no visual: medidas, cores e textos vêm de lá.

## Identidade

Gradientes de verde, bolhas desfocadas ao fundo, brilho verde nos botões, cantos arredondados, header translúcido.

## Tema claro e escuro

- O escuro é o padrão. A escolha fica em `localStorage`, na chave `tema`.
- O tema é o atributo `data-tema` do `<html>`, aplicado no `index.html` antes de a página aparecer.
- No React, use o hook `src/hooks/useTema.js`.
- Os tokens mudam de valor sozinhos: não use `dark:` nem cor escrita à mão no JSX.

## Cores

Declaradas em `src/index.css`; use pelo nome (`bg-fundo`, `text-destaque`).

| Token | Escuro | Claro | Uso |
|---|---|---|---|
| `fundo` | `#060B0A` | `#F8F9F5` | fundo das páginas |
| `superficie` | `#060B0A` | `#FFFFFF` | botões com brilho |
| `painel` | `#0D1412` | `#FFFFFF` | janela da stack, atalhos do contato |
| `formulario` | texto a 6% (`#0D1412` no celular) | `#EDF1E8` | fundo do formulário |
| `campo` | texto a 8% (7% no celular) | `#FFFFFF` | campos do formulário |
| `cartao` | verde-escuro a 15% | `#EDF1E8` | cartões da stack |
| `imagem` | `#2E3A2F` | `#E3E9DC` | espaço reservado de imagem |
| `etiqueta` | texto a 10% | verde-escuro a 7% (branco no celular) | etiquetas |
| `etiqueta-neutra` | texto a 10% | `#FFFFFF` | etiquetas de Sobre mim e dos detalhes |
| `selecao` | verde a 15% | verde a 20% | caixa do curso |
| `alca` | `#F8F8F8` | igual | alças da caixa de seleção |
| `borda` | `#444444` | `#CBD6C4` | bordas de etiquetas |
| `borda-suave` | cinza a 20% | `#CBD6C4` | campos, atalhos, linha do rodapé |
| `texto` | `#F8F8F8` | `#0F1A16` | texto principal |
| `texto-suave` | `#A7A7A7` | `#555F59` | texto secundário |
| `destaque` | `#88B876` | `#35605A` | empresa, ícones, item ativo |
| `realce` | `#CDEB85` | `#35605A` | curso, "+", pontos acesos |
| `sobre-verde` | `#060B0A` | `#0F1A16` | texto sobre botão verde |
| `verde-escuro` / `verde` / `verde-claro` | `#35605A` / `#88B876` / `#CDEB85` | iguais | gradientes e detalhes |

Degradês de um só texto (`--degrade-logo`, `--degrade-menu`, `--degrade-software`, `--degrade-developer`) também são variáveis do `index.css`: use `degrade bg-(image:--degrade-logo)`.

Classes prontas: `degrade` (texto em gradiente), `brilho` e `brilho-icone` (botões), `brilho-foto` (fotos e imagens), `bolha`.

## Tipografia e layout

- Fonte: Inter com tamanho óptico, carregada no `index.html`.
- Mobile primeiro. O layout de computador do design começa no `lg` (1024 px).
- Margem lateral no celular: 24 px. Largura do conteúdo no computador: 1100 px (1200 px em Sobre mim e nos detalhes).
- Entre seções: 140 px no computador, 80 px no celular.
- Raios: 10 px (botões), 15 px (cartões e campos), 20 px (etiquetas).

## Animações

Objetivo: dar vida sem atrasar a leitura.

- Em animações novas, animar só `transform` e `opacity`.
- Microinterações: 150–300 ms. Entrada de itens: 400–700 ms, em cascata, repetindo quando o item volta para a tela.
- Respeitar `prefers-reduced-motion` em toda animação.
- O conteúdo nunca depende da animação para aparecer.
- Entrada de itens: componente `Aparecer` (biblioteca Motion, aprovada). Efeitos simples continuam em CSS.
- As bolhas coloridas da abertura seguem o mouse no computador. As demais (`Bolha`) ficam paradas.
- As fotos menores da experiência abrem ampliadas ao clicar (`JanelaFoto`, pedido de 25/12/2026, fora do design).
- As fotos da experiência não giram por enquanto (decisão de 25/12/2026).

## Acessibilidade

- Tudo que é clicável é `<a>` ou `<button>`, com foco visível.
- Imagens com `alt` que descreve o conteúdo; decorativas com `alt=""`.
- Um único `<h1>` por página.
