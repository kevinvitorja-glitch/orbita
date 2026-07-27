import { Link } from "react-router-dom";
import Card from "../../../../components/Card/Card";

function ProfileCard() {
  return (
    <Card>
      <section className="module-card">
        <div className="module-card-header">
          <div>
            <p className="module-card-label">Perfil</p>
            <h3 className="module-card-value">Kevin</h3>
          </div>

          <span className="module-card-status">Seu espaço</span>
        </div>

        <div className="module-card-details">
          <p>
            Memórias
            <strong>0</strong>
          </p>

          <p>
            Objetivos
            <strong>0 ativos</strong>
          </p>
        </div>

        <Link className="module-card-link" to="/perfil">
          Abrir perfil →
        </Link>
      </section>
    </Card>
  );
}

export default ProfileCard;