# Portfólio — Artur Tribeck

SPA em React 19 + Vite 7 + Tailwind 4, com rotas pelo react-router 7. JavaScript (JSX), sem backend próprio. O contato usa Formspree.

## Comandos

- `npm ci` — instalar dependências
- `npm run dev` — servidor local
- `npm run lint` e `npm run build` — rodar antes de dar uma tarefa como pronta

Não há testes automatizados. Mudança visual se confere no navegador, em 375 px e 1440 px.

## Mapa

- `src/pages/` — uma por rota: `Home`, `DetalhesProjeto`
- `src/sections/` — blocos da página
- `src/components/` — peças reutilizáveis
- `src/data/portfolio_data.json` — projetos, certificados e tecnologias
- `src/index.css` — estilos globais e animações
- `public/` — imagens, referenciadas por caminho absoluto

## Antes de mexer

Leia a spec do assunto:

- [Design e animações](docs/specs/design.md)
- [Código](docs/specs/codigo.md)
- [Trabalho em paralelo](docs/specs/paralelo.md)
- [Roadmap e tarefas](docs/specs/roadmap.md)
- Tarefa nova: copie [o modelo](docs/specs/_modelo.md)

## Regras que valem sempre

- Nada direto na `main`: trabalhe em branch e entregue por PR. Commit só quando o Artur pedir.
- A identidade visual atual é aprovada. Modernizar é evoluir, não redesenhar.
- Faça só o que a tarefa pede e só nos arquivos que ela lista.
- Dependência nova, mudança de paleta, de rota ou de formato do JSON: pergunte antes.
- Textos do site em português. Não reescreva textos pessoais sem pedido.
- Se o código e a spec discordarem, avise em vez de escolher sozinho.
