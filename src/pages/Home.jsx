import { temProjetos } from "../data/conteudo";
import About from "../sections/About";
import Contato from "../sections/Contato";
import Experiencia from "../sections/Experiencia";
import HeroArea from "../sections/HeroArea";
import Projects from "../sections/Projects";
import Stack from "../sections/Stack";

function Home() {
  return (
    <>
      <HeroArea />
      <Experiencia />
      {temProjetos && <Projects />}
      <Stack />
      <About />
      <Contato />
    </>
  );
}

export default Home;
