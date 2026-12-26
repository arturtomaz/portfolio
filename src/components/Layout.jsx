import { Outlet } from "react-router-dom";
import Footer from "../sections/Footer";
import Header from "../sections/Header";
import RolarAoNavegar from "./RolarAoNavegar";

function Layout() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-fundo">
      <RolarAoNavegar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
