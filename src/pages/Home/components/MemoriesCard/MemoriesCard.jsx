import { Link } from "react-router-dom";
import Card from "../../../../components/Card/Card";

function MemoriesCard() {
  return (
    <Card>
      <section className="module-card">
        <div className="module-card-header">
          <div>
            <p className="module-card-label">Memórias</p>
            <h3 className="module-card-value">0 registros</h3>
          </div>

          <span className="module-card-status">Sua história</span>
        </div>

        <div className="module-card-details">
          <p>
            Última memória
            <strong>Nenhuma ainda</strong>
          </p>

          <p>
            Humor recente
            <strong>—</strong>
          </p>
        </div>

        <Link className="module-card-link" to="/memorias">
          Abrir memórias →
        </Link>
      </section>
    </Card>
  );
}

export default MemoriesCard;