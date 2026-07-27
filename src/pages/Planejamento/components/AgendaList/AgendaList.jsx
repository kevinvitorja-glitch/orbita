import { useState } from "react";
import { Calendar, Clock, Plus, Trash2 } from "lucide-react";
import { usePersistedState } from "../../../../hooks/usePersistedState";
import "./AgendaList.css";

export function AgendaList() {
  const [events, setEvents] = usePersistedState("@orbita:agenda-events", [
    { id: 1, title: "Reunião de Alinhamento", time: "10:00", date: "2026-06-15" },
    { id: 2, title: "Desenvolvimento do Projeto Órbita", time: "14:30", date: "2026-06-15" }
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newDate, setNewDate] = useState(new Date().toISOString().slice(0, 10));

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (newTitle.trim() && newTime) {
      setEvents([
        ...events,
        { id: Date.now(), title: newTitle, time: newTime, date: newDate }
      ]);
      setNewTitle("");
      setNewTime("");
      setIsAdding(false);
    }
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  return (
    <div className="agenda-list-container">
      <div className="agenda-header">
        <div className="agenda-title-wrapper">
          <div className="agenda-icon">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3>Agenda & Compromissos</h3>
            <p>Gerencie sua rotina diária</p>
          </div>
        </div>
        <button onClick={() => setIsAdding(!isAdding)} className="agenda-add-btn">
          <Plus className="w-4 h-4 mr-1" /> Novo Evento
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAddEvent} className="agenda-form">
          <input
            type="text"
            placeholder="Título do evento"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            required
          />
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            required
          />
          <button type="submit">Salvar</button>
        </form>
      )}

      <div className="agenda-items">
        {events.length === 0 ? (
          <p className="agenda-empty">Nenhum evento agendado.</p>
        ) : (
          events.map((event) => (
            <div key={event.id} className="agenda-item">
              <div className="agenda-item-info">
                <span className="agenda-time"><Clock className="w-3.5 h-3.5 inline mr-1" /> {event.time}</span>
                <h4>{event.title}</h4>
                <span className="agenda-date">{event.date}</span>
              </div>
              <button onClick={() => handleDeleteEvent(event.id)} className="agenda-delete-btn">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AgendaList;