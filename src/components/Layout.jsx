import { Outlet } from "react-router-dom";

// Importaremos Header y Footer más tarde, por ahora son place-holders
const Header = () => (
  <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>Menú Base</nav>
);
const Footer = () => (
  <footer style={{ padding: "10px", backgroundColor: "#333", color: "white" }}>
    Footer Base
  </footer>
);

const Layout = () => {
  return (
    <div className="layout-container">
      <Header />
      <main style={{ minHeight: "60vh", padding: "20px" }}>
        {/* El componente <Outlet /> carga el contenido de la ruta actual (Home, Contacto, etc.) */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
