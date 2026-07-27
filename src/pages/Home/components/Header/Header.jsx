import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__greeting">
        <span className="header__subtitle">Boa tarde,</span>
        <h1>Kevin</h1>
        <p className="header__date">📅 Segunda-feira, 27 de julho</p>
      </div>

      <button
        className="header__profile-avatar"
        onClick={() => navigate("/perfil")}
        title="Ir para o Perfil"
      >
        <span>K</span>
      </button>
    </header>
  );
}

export default Header;