import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Licitations from "./pages/Licitations";
import Providers from "./pages/Providers";
import Detail from "./pages/Detail";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/licitaciones" element={<Licitations />} />
        <Route path="/proveedores" element={<Providers />} />
        <Route path="/licitacion/:codigo" element={<Detail />} />
      </Routes>
    </>
  );
}
export default App
