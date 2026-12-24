# Roadmap e tarefas

Status: `a fazer`, `fazendo`, `pronto`.

## Fase 1 — Base (em sequência)

| # | Tarefa | Arquivos | Status |
|---|---|---|---|
| 1 | Instalar dependências e registrar o estado de lint e build | — | pronto |
| 2 | Tokens de cor no `@theme` e troca dos valores escritos à mão | `src/index.css`, JSX em geral | pronto |
| 3 | Ícones como componentes (inclui os três ícones sociais já existentes) | `src/components/`, quem os importa | pronto |
| 4 | Base de animação: utilitário de entrada de seção e `prefers-reduced-motion` | `src/index.css`, novo componente | pronto |
| 5 | Carregar a Inter, para o site aparecer igual em todos os aparelhos. Conferir os pesos usados e o layout em 375 px e 1440 px | `index.html` | pronto |

## Fase 2 — Seções (podem rodar em paralelo)

Cada tarefa limpa o código e adiciona as animações da sua parte.

| # | Tarefa | Arquivos | Status |
|---|---|---|---|
| A | Header e menu mobile | `sections/Header.jsx`, `components/MenuItem.jsx`, `components/ArturTribeck.jsx` | a fazer |
| B | Abertura | `sections/HeroArea.jsx`, `components/BotaoHero.jsx`, `components/TecnologiaHero.jsx` | a fazer |
| C | Portfólio | `sections/Projects.jsx`, `components/Projeto.jsx`, `Certificado.jsx`, `Tecnologia.jsx`, `BotaoPortfolio.jsx` | a fazer |
| D | Sobre e contato | `sections/About.jsx`, `sections/Contato.jsx`, `components/InputContact.jsx` | a fazer |
| E | Página do projeto | `pages/DetalhesProjeto.jsx` | a fazer |

`BotaoHero` e `TecnologiaHero` também são usados pela página do projeto (E): B não muda a interface deles.

## Problemas já vistos no código

| Problema | Onde | Entra em |
|---|---|---|
| Endereço de projeto inexistente quebra a página: lê `p.tecnologias` antes de testar `!p` | `DetalhesProjeto.jsx` | E |
| `avatar.jpg` (2,7 MB) ficou sem uso depois do favicon novo | `public/` | confirmar antes de apagar |
| `Main Hero Teste.png` (7,9 MB) sem uso no código | `public/` | 1, confirmar antes de apagar |

## A verificar

- Abrir direto ou recarregar `/projetos/1` no site publicado. Sem regra de reescrita na Vercel (não há `vercel.json`), pode dar 404.
