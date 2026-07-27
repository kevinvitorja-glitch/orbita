import { useEffect } from "react";
import { useState } from "react";
import "./Widgets.css";
import { widgets } from "./widgets.data";
import Icon from "../../../../components/Icons/Icon";
import { moods } from "../TodayMood/todayMood.data"; // Reutiliza os humores já existentes
import { usePersistedState } from "../../../../hooks/usePersistedState";

function Widgets() {
  const [activeWidget, setActiveWidget] = useState(null);
  const today = new Date().toISOString().slice(0, 10);

  // Persiste o humor vinculado à data atual para resetar automaticamente em um novo dia
  const [moodData, setMoodData] = usePersistedState("@orbita:selectedMood", {
    date: today,
    mood: null,
  });

  // Reseta o humor se o dia mudou
  useEffect(() => {
    if (moodData.date !== today) {
      setMoodData({ date: today, mood: null });
    }
  }, [today, moodData.date, setMoodData]);

  const selectedMood = moodData.mood;

  const setSelectedMood = (moodLabel) => {
    setMoodData({ date: today, mood: moodLabel });
  };

  // Fecha o modal
  const closeModal = () => setActiveWidget(null);

  return (
    <section className="widgets">
      <h2 className="widgets__title">Widgets</h2>

      <div className="widgets__grid">
        {widgets.map((widget) => (
          <article
            className="widgets__card widgets__card--clickable"
            key={widget.id || widget.title}
            onClick={() => setActiveWidget(widget.id)}
          >
            <Icon name={widget.icon} size="medium" />

            <div className="widgets__content">
              <p className="widgets__label">{widget.title}</p>
              <strong className="widgets__value">
                {widget.id === "humor" && selectedMood
                  ? selectedMood
                  : widget.value}
              </strong>
            </div>
          </article>
        ))}
      </div>

      {/* MODAL INTERATIVO */}
      {activeWidget && (
        <div className="widget-modal-overlay" onClick={closeModal}>
          <div
            className="widget-modal-content"
            onClick={(e) => e.stopPropagation()} // Impede o fechamento ao clicar dentro do modal
          >
            <button className="widget-modal-close" onClick={closeModal}>
              ✕
            </button>

            {/* Conteúdo: Humor de Hoje */}
            {activeWidget === "humor" && (
              <div className="widget-modal-body">
                <h3>Como você está se sentindo hoje?</h3>
                <p>Selecione seu sentimento para registrar no seu dia:</p>
                <div className="widget-mood-options">
                  {moods.map((mood) => (
                    <button
                      key={mood.label}
                      className={
                        selectedMood === mood.label
                          ? "widget-mood-btn active"
                          : "widget-mood-btn"
                      }
                      onClick={() => {
                        setSelectedMood(mood.label);
                        closeModal();
                      }}
                    >
                      <span className="mood-emoji">{mood.emoji}</span>
                      <span>{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conteúdo: Próximo Compromisso */}
            {activeWidget === "compromissos" && (
              <div className="widget-modal-body">
                <h3>Próximo Compromisso</h3>
                <div className="widget-detail-card">
                  <p className="detail-time">⏰ Hoje, 19:00</p>
                  <strong className="detail-title">Reunião de Alinhamento</strong>
                  <p className="detail-desc">
                    Revisão das metas e objetivos da semana.
                  </p>
                </div>
              </div>
            )}

            {/* Conteúdo: Objetivos do Dia */}
            {activeWidget === "objetivos" && (
              <div className="widget-modal-body">
                <h3>Objetivos do Dia</h3>
                <ul className="widget-goals-list">
                  <li>
                    <input type="checkbox" id="goal-1" />
                    <label htmlFor="goal-1">Finalizar refatoração da Home</label>
                  </li>
                  <li>
                    <input type="checkbox" id="goal-2" />
                    <label htmlFor="goal-2">Organizar planejamento semanal</label>
                  </li>
                  <li>
                    <input type="checkbox" id="goal-3" />
                    <label htmlFor="goal-3">Registrar movimentação financeira</label>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Widgets;