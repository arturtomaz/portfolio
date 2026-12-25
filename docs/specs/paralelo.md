# Trabalho em paralelo

## Antes de dividir

- Cada tarefa tem spec própria (ou linha no roadmap) com objetivo, arquivos que pode mudar e critério de pronto.
- Duas tarefas em paralelo não podem mudar o mesmo arquivo.
- Se uma depende do resultado da outra, rodam em sequência.
- O que duas tarefas usam (tokens, componente base, formato de dado) é feito e commitado antes.

## Arquivos compartilhados

Só mudam em tarefa sequencial, nunca em paralelo:

`package.json`, `package-lock.json`, `src/index.css`, `src/App.jsx`, `src/main.jsx`, `src/pages/Home.jsx`, `src/data/`, `src/hooks/`, `src/components/icons/`, os componentes usados por mais de uma seção (`Aparecer`, `Bolha`, `Botao`, `Etiqueta`, `Layout`, `LinkSecao`, `RolarAoNavegar`, `Secao`, `SectionTitle`), `index.html`, `vercel.json`, `CLAUDE.md`, `docs/specs/`

## Cada agente

- Trabalha em worktree e branch próprios.
- Lê o `CLAUDE.md` e a sua tarefa antes de começar.
- Se precisar mudar um arquivo fora da lista, para e avisa.
- Ao terminar, informa: o que mudou, o que conferiu e o que ficou faltando.

## Integração

- Juntar uma branch por vez, rodando lint e build depois de cada uma.
- Quem integra atualiza o status no [roadmap](roadmap.md).
