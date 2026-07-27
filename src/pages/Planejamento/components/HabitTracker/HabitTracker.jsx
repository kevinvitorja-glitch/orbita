import { useState } from "react";
import { CheckSquare, Flame, Check, Plus, Trash2 } from "lucide-react";
import { usePersistedState } from "../../../../hooks/usePersistedState";
import "./HabitTracker.css";

export function HabitTracker() {
  const [habits, setHabits] = usePersistedState("@orbita:habit-tracker", [
    { id: 1, title: "Beber 2L de água", completedToday: false, streak: 5 },
    { id: 2, title: "Ler por 30 minutos", completedToday: true, streak: 12 },
    { id: 3, title: "Exercício físico", completedToday: false, streak: 3 },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (newTitle.trim()) {
      setHabits([
        ...habits,
        { id: Date.now(), title: newTitle, completedToday: false, streak: 0 }
      ]);
      setNewTitle("");
      setIsAdding(false);
    }
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const nextCompleted = !habit.completedToday;
        return {
          ...habit,
          completedToday: nextCompleted,
          streak: nextCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1)
        };
      }
      return habit;
    }));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  return (
    <div className="habit-tracker-container">
      <div className="habit-header">
        <div className="habit-title-wrapper">
          <div className="habit-icon">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h3>Rastreador de Hábitos</h3>
            <p>Mantenha sua constância diária</p>
          </div>
        </div>
        <button onClick={() => setIsAdding(!isAdding)} className="habit-add-btn">
          <Plus className="w-4 h-4 mr-1" /> Novo Hábito
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAddHabit} className="habit-form">
          <input
            type="text"
            placeholder="Nome do hábito..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          <button type="submit">Adicionar</button>
        </form>
      )}

      <div className="habit-list">
        {habits.length === 0 ? (
          <p className="habit-empty">Nenhum hábito cadastrado.</p>
        ) : (
          habits.map((habit) => (
            <div key={habit.id} className={`habit-item ${habit.completedToday ? "completed" : ""}`}>
              <div className="habit-item-left" onClick={() => toggleHabit(habit.id)}>
                <div className="habit-checkbox">
                  {habit.completedToday && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className="habit-title">{habit.title}</span>
              </div>

              <div className="habit-meta">
                <span className="habit-streak">
                  <Flame className="w-4 h-4 text-orange-500 inline mr-1" /> {habit.streak} dias
                </span>
                <button onClick={() => deleteHabit(habit.id)} className="habit-delete-btn">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default HabitTracker;