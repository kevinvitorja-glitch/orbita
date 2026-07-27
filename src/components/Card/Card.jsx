import "./Card.css";

function Card({ children }) {
  return (
    <section className="card">
      {children}
    </section>
  );
}

export default Card;