import { useNavigate } from "react-router-dom";
import "./QuickActions.css";
import { quickActions } from "./quickActions.data";
import Icon from "../../../../components/Icons/Icon";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="quick-actions">
      <h2 className="quick-actions__title">Atalhos rápidos</h2>

      <div className="quick-actions__items">
        {quickActions.map((action) => (
          <button
            className="quick-actions__button"
            key={action.label}
            onClick={() => action.path && navigate(action.path)}
          >
            <Icon name={action.icon} size="medium" />
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default QuickActions;