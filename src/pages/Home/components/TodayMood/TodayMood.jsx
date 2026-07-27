import { useState } from "react";
import "./TodayMood.css";
import { moods } from "./todayMood.data";

function TodayMood() {

  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <section className="today-mood">

      <h2 className="today-mood__title">
        Como você está hoje?
      </h2>

      <p className="today-mood__subtitle">
        Registre como você se sente neste momento.
      </p>

      <div className="today-mood__options">

        {moods.map((mood) => (
  <button
    key={mood.label}
    className={
      selectedMood === mood.label
        ? "active"
        : ""
    }
    onClick={() => setSelectedMood(mood.label)}
  >
    {mood.emoji}

    <span>
      {mood.label}
    </span>

  </button>
))}

      </div>

    </section>
  );
}

export default TodayMood;