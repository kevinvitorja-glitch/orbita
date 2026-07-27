import "./GastosChart.css";

const categoryIcons = {
  Alimentação: "🍔",
  Transporte: "🚌",
  Moradia: "🏠",
  Saúde: "💊",
  Educação: "📚",
  Lazer: "🎮",
  Compras: "🛍️",
  Trabalho: "💼",
  Investimentos: "📈",
  Salário: "💰",
  Outros: "📦",
};

function GastosChart({ data }) {
  if (!data.length) {
    return (
      <div className="gastos-chart-empty">
        Nenhum gasto registrado neste mês.
      </div>
    );
  }

  return (
    <div className="gastos-chart">
      {data.map((item) => (
        <div
          className="gastos-chart-item"
          key={item.category}
        >
          <div className="gastos-chart-header">
            <span>
              {categoryIcons[item.category] || "📦"} {item.category}
            </span>

            <strong>
              {item.percentage.toFixed(0)}%
            </strong>
          </div>

          <div className="gastos-chart-bar">
            <div
              className="gastos-chart-fill"
              style={{
                width: `${item.percentage}%`,
              }}
            />
          </div>

          <small>
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(item.value)}
          </small>
        </div>
      ))}
    </div>
  );
}

export default GastosChart;