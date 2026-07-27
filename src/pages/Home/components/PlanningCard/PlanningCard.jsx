import { Link } from "react-router-dom";
import Card from "../../../../components/Card/Card";

function PlanningCard() {
  return (
    <Card>
      <section className="module-card">
        <div className="module-card-header">
          <div>
            <p className="module-card-label">Planejamento</p>
            <h3 className="module-card-value">0 objetivos</h3>
          </div>

          <span className="module-card-status">Em foco</span>
        </div>

        <div className="module-card-details">
          <p>
            Meta principal
            <strong>Nenhuma definida</strong>
          </p>

          <p>
            Concluídos
            <strong>0</strong>
          </p>
        </div>

        <Link className="module-card-link" to="/planejamento">
          Abrir planejamento →
        </Link>
      </section>
    </Card>
  );
}

export default PlanningCard;