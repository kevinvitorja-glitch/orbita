import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end className="navbar-item">
        Home
      </NavLink>

      <NavLink to="/financeiro" className="navbar-item">
        Finanças
      </NavLink>

      <NavLink to="/memorias" className="navbar-item">
        Memórias
      </NavLink>

      <NavLink to="/planejamento" className="navbar-item">
        Planejamento
      </NavLink>

      <NavLink to="/perfil" className="navbar-item">
        Perfil
      </NavLink>
    </nav>
  );
}

export default Navbar;