import { Link } from "react-router-dom";
import Card from "../../../../components/Card/Card";

function FinanceCard() {
  return (
    <Card>
      <Link to="/financeiro" className="module-card-content">
        <div className="module-card-header">
          <span className="module-card-label">Financeiro</span>
          <span className="module-card-arrow">↗</span>
        </div>

        <div className="module-card-body">
          <h3 className="module-card-value">R$ 0,00</h3>
          <p className="module-card-subtitle">Saldo atual</p>
        </div>
      </Link>
    </Card>
  );
}

export default FinanceCard;