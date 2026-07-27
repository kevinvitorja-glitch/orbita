import { useEffect } from "react";
import { usePersistedState } from "../../../../hooks/usePersistedState";
import "./DailyQuote.css";
import { dailyQuotes } from "./dailyQuote.data";

function DailyQuote() {
  const today = new Date().toISOString().slice(0, 10);

  // Inicializa com um valor seguro para evitar chamadas impuras durante a renderização
  const [dailyData, setDailyData] = usePersistedState("@orbita:dailyQuote", {
    date: today,
    quote: dailyQuotes[0],
  });

  // Sorteia a frase de forma limpa dentro do useEffect se o dia mudou ou for o primeiro acesso
  useEffect(() => {
    if (dailyData.date !== today || !dailyData.quote) {
      const randomIndex = Math.floor(Math.random() * dailyQuotes.length);
      setDailyData({
        date: today,
        quote: dailyQuotes[randomIndex],
      });
    }
  }, [today, dailyData.date, dailyData.quote, setDailyData]);

  const quote = dailyData.quote || dailyQuotes[0];

  return (
    <section className="daily-quote">
      <p className="daily-quote__text">
        "{quote.quote}"
      </p>

      <span className="daily-quote__author">
        — {quote.author}
      </span>
    </section>
  );
}

export default DailyQuote;