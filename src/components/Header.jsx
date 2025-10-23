import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav style={{ padding: '15px', backgroundColor: '#e0e0e0', display: 'flex', gap: '20px' }}>
      {/* Las rutas deben coincidir con lo que el líder definirá en App.jsx */}
      <Link to="/" style={{ textDecoration: 'none', color: 'darkblue' }}>Inicio</Link>
      <Link to="/quienes-somos" style={{ textDecoration: 'none', color: 'darkblue' }}>Quienes Somos</Link>
      <Link to="/contacto" style={{ textDecoration: 'none', color: 'darkblue' }}>Contacto</Link>
    </nav>
  );
};

export default Header;