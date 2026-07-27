import { useState } from "react";
import { Target, CheckCircle2, Circle, Plus, Trash2 } from "lucide-react";
import { usePersistedState } from "../../../../hooks/usePersistedState";
import "./TodayFocus.css";

export function TodayFocus() {
  const [focusItems, setFocusItems] = usePersistedState("@orbita:today-focus", [
    { id: 1, title: "Concluir a refatoração dos componentes", completed: false },
    { id: 2, title: "Revisar planejamento semanal", completed: true },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const handleAddFocus = (e) => {
    e.preventDefault();
    if (newTitle.trim()) {
      setFocusItems([
        ...focusItems,
        { id: Date.now(), title: newTitle, completed: false }
      ]);
      setNewTitle("");
      setIsAdding(false);
    }
  };

  const toggleFocus = (id) => {
    setFocusItems(focusItems.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteFocus = (id) => {
    setFocusItems(focusItems.filter(item => item.id !== id));
  };

  return (
    <div className="today-focus-container">
      <div className="today-focus-header">
        <div className="today-focus-title-wrapper">
          <div className="today-focus-icon">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3>Foco do Dia</h3>
            <p>Prioridades principais para hoje</p>
          </div>
        </div>
        <button onClick={() => setIsAdding(!isAdding)} className="today-focus-add-btn">
          <Plus className="w-4 h-4 mr-1" /> Novo Foco
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAddFocus} className="today-focus-form">
          <input
            type="text"
            placeholder="Qual o foco principal?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          <button type="submit">Adicionar</button>
        </form>
      )}

      <div className="today-focus-list">
        {focusItems.length === 0 ? (
          <p className="today-focus-empty">Nenhum foco definido para hoje.</p>
        ) : (
          focusItems.map((item) => (
            <div key={item.id} className={`today-focus-item ${item.completed ? "completed" : ""}`}>
              <div className="today-focus-item-left" onClick={() => toggleFocus(item.id)}>
                <div className="today-focus-checkbox">
                  {item.completed ? <CheckCircle2 className="w-5 h-5 text-purple-400" /> : <Circle className="w-5 h-5" />}
                </div>
                <span className="today-focus-title">{item.title}</span>
              </div>
              <button onClick={() => deleteFocus(item.id)} className="today-focus-delete-btn">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodayFocus;