import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import DetalhesProjeto from "./pages/DetalhesProjeto";

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/projetos/:id" element={<DetalhesProjeto />} />
            </Route>
          </Routes>
        </Router>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
