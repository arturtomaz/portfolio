import { useState } from "react";
import Aparecer from "../components/Aparecer";
import AtalhoContato from "../components/AtalhoContato";
import Bolha from "../components/Bolha";
import CurriculoIcon from "../components/icons/CurriculoIcon";
import EnviarIcon from "../components/icons/EnviarIcon";
import GitHubIcon from "../components/icons/GitHubIcon";
import LinkedinIcon from "../components/icons/LinkedinIcon";
import InputContact from "../components/InputContact";
import Secao from "../components/Secao";
import links from "../data/links.json";

const ATALHOS = [
  { titulo: "LinkedIn", ...links.linkedin, icone: LinkedinIcon },
  { titulo: "GitHub", ...links.github, icone: GitHubIcon },
  { titulo: "Meu currículo", ...links.curriculo, icone: CurriculoIcon },
];

function Contato() {
  const [status, setStatus] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);
    setStatus("");
    setEnviando(true);

    try {
      const response = await fetch(links.formulario, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("Mensagem enviada com sucesso!");
        form.reset();
      } else {
        setStatus("Ocorreu um erro. Tente novamente.");
      }
    } catch (error) {
      setStatus("Erro de conexão. Tente novamente. (" + error.message + ")");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Secao
      id="contact"
      titulo="Contato"
      subtitulo="Ficou alguma dúvida? Entre em contato comigo!"
      className="pb-10 lg:pb-12"
    >
      <Bolha className="top-[320px] -left-[200px] hidden lg:block" />
      <Bolha className="top-[80px] -right-[160px] hidden lg:block" />

      <div className="mx-auto mt-7 grid max-w-[600px] grid-cols-1 items-start gap-7 lg:mt-[74px] lg:max-w-none lg:grid-cols-[minmax(0,480fr)_minmax(0,560fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[60px] lg:gap-y-12">
        <Aparecer de="esquerda" className="lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-1.5 text-center lg:gap-4 lg:text-left">
            <h3 className="degrade mx-auto w-fit text-[26px] leading-[34px] font-semibold lg:mx-0 lg:text-[40px] lg:leading-[52px]">
              Vamos conversar?
            </h3>
            <p className="text-[14px] leading-[17px] text-texto-suave lg:text-[17px] lg:leading-7">
              Me mande uma mensagem.
            </p>
          </div>
        </Aparecer>

        <div className="rounded-[15px] bg-[color:light-dark(var(--color-formulario),var(--color-painel))] p-[18px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:bg-formulario lg:p-9">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 lg:gap-4">
            <Aparecer de="esquerda">
              <InputContact
                type="text"
                name="name"
                placeholder="Digite seu nome"
                aria-label="Nome"
                autoComplete="name"
              />
            </Aparecer>
            <Aparecer de="direita" atraso={0.1}>
              <InputContact
                type="email"
                name="email"
                placeholder="Digite seu melhor email"
                aria-label="Email"
                autoComplete="email"
              />
            </Aparecer>
            <Aparecer de="esquerda" atraso={0.2}>
              <InputContact
                multilinha
                name="message"
                placeholder="Digite aqui sua mensagem"
                aria-label="Mensagem"
                autoComplete="off"
              />
            </Aparecer>
            <Aparecer de="zoom" atraso={0.3}>
              <button
                type="submit"
                disabled={enviando}
                className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-verde text-[15px] font-semibold text-sobre-verde transition-transform duration-200 hover:scale-102 active:scale-98 disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:scale-100 lg:h-[54px] lg:rounded-[15px] lg:text-[16px]"
              >
                Enviar mensagem
                <EnviarIcon className="size-[17px] lg:size-[18px]" />
              </button>
            </Aparecer>
          </form>
          <div role="status">
            {status && <p className="mt-4 text-center font-semibold text-destaque">{status}</p>}
          </div>
        </div>

        <ul className="flex flex-col gap-2.5 lg:col-start-1 lg:row-start-2 lg:gap-4">
          {ATALHOS.map(({ titulo, url, rotulo, icone }, indice) => (
            <li key={titulo}>
              <Aparecer de="esquerda" atraso={indice * 0.1}>
                <AtalhoContato href={url} titulo={titulo} rotulo={rotulo} icone={icone} />
              </Aparecer>
            </li>
          ))}
        </ul>
      </div>
    </Secao>
  );
}

export default Contato;
