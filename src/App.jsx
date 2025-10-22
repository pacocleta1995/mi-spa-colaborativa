import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Todas las páginas usarán el componente Layout (con Header y Footer) */}
        <Route path="/" element={<Layout />}>
          {/* Aquí irán las rutas que creará el Dev 1 y tú más tarde */}
          {/* <Route index element={<Home />} /> */}
          {/* <Route path="quienes-somos" element={<About />} /> */}

          <Route path="*" element={<h1>404 | Página no encontrada</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
