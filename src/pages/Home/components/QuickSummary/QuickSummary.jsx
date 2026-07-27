import "./QuickSummary.css";
import { summaryItems } from "./quickSummary.data";

function QuickSummary() {

  return (
    <section className="quick-summary">

      <h2 className="quick-summary__title">
        Resumo rápido
      </h2>

      <div className="quick-summary__items">

        {summaryItems.map((item) => (
          <div 
            className="quick-summary__item"
            key={item.title}
          >

            <span className="quick-summary__icon">
              {item.icon}
            </span>

            <div>
              <h3>
                {item.title}
              </h3>

              <p>
                {item.value}
              </p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default QuickSummary;