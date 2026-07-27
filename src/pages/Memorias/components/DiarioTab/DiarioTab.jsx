import { useState } from 'react';
import { Calendar, Search, Smile, Heart, Lightbulb, Star, Edit3, Save } from 'lucide-react';
import { usePersistedState } from "../../../../hooks/usePersistedState";
import './DiarioTab.css';

export function DiarioTab() {
  const [entries, setEntries] = usePersistedState('@orbita:diario-entries', {
    '2026-07-27': {
      content: 'Hoje foi um dia extremamente produtivo estruturando as abas e o diário dentro de Memórias.',
      mood: '🚀 Produtivo',
      gratitude: 'Clareza mental e foco total na arquitetura do código.',
      learnings: 'A modularização facilita muito a organização do segundo cérebro.',
      rating: 5,
    }
  });

  const [currentDate, setCurrentDate] = useState('2026-07-27');
  const [searchQuery, setSearchQuery] = useState('');

  const currentEntry = entries[currentDate] || {
    content: '',
    mood: '😊 Neutro/Bem',
    gratitude: '',
    learnings: '',
    rating: 3,
  };

  const [content, setContent] = useState(currentEntry.content);
  const [mood, setMood] = useState(currentEntry.mood);
  const [gratitude, setGratitude] = useState(currentEntry.gratitude);
  const [learnings, setLearnings] = useState(currentEntry.learnings);
  const [rating, setRating] = useState(currentEntry.rating);

  const handleSelectDate = (dateStr) => {
    setCurrentDate(dateStr);
    const existing = entries[dateStr] || { content: '', mood: '😊 Neutro/Bem', gratitude: '', learnings: '', rating: 3 };
    setContent(existing.content);
    setMood(existing.mood);
    setGratitude(existing.gratitude);
    setLearnings(existing.learnings);
    setRating(existing.rating);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEntries({
      ...entries,
      [currentDate]: { content, mood, gratitude, learnings, rating }
    });
    alert('Registro do diário salvo com sucesso!');
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    return `2026-07-${dayStr}`;
  });

  return (
    <div className="diario-tab-container animate-fade-in">
      <div className="diario-top-header">
        <div>
          <h2 className="diario-section-title">Diário & Reflexão</h2>
          <p className="diario-section-subtitle">Sua linha do tempo emocional e aprendizados diários.</p>
        </div>
        
        <div className="diario-search-box">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Pesquisar nas anotações..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="diario-calendar-bar">
        <div className="calendar-bar-header">
          <Calendar className="w-4 h-4 text-purple-400" />
          <span>Julho de 2026</span>
        </div>
        <div className="calendar-days-scroll">
          {daysInMonth.map(date => {
            const dayNum = date.split('-')[2];
            const isSelected = date === currentDate;
            const hasEntry = entries[date];
            return (
              <button
                key={date}
                className={`calendar-day-btn ${isSelected ? 'active' : ''} ${hasEntry ? 'has-entry' : ''}`}
                onClick={() => handleSelectDate(date)}
              >
                <span className="day-number">{dayNum}</span>
                {hasEntry && <span className="entry-dot"></span>}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSave} className="diario-main-layout">
        <div className="diario-editor-column">
          <div className="diario-card-row">
            <div className="diario-card flex-1">
              <label className="diario-label">
                <Smile className="w-4 h-4 text-purple-400" /> Humor do Dia
              </label>
              <select value={mood} onChange={(e) => setMood(e.target.value)} className="diario-select">
                <option value="🚀 Produtivo">🚀 Produtivo</option>
                <option value="😊 Tranquilo">😊 Tranquilo</option>
                <option value="💡 Inspirado">💡 Inspirado</option>
                <option value="⚡ Energético">⚡ Energético</option>
                <option value="🌧️ Desafiador">🌧️ Desafiador</option>
              </select>
            </div>

            <div className="diario-card flex-1">
              <label className="diario-label">
                <Star className="w-4 h-4 text-amber-400" /> Nota da Jornada
              </label>
              <div className="rating-selector">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className={`star-btn ${rating >= star ? 'active' : ''}`}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="diario-card">
            <label className="diario-label">
              <Edit3 className="w-4 h-4 text-purple-400" /> Registro Diário ({currentDate})
            </label>
            <textarea 
              rows="6"
              placeholder="Escreva livremente sobre seus pensamentos e reflexões..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="diario-textarea"
            ></textarea>
          </div>
        </div>

        <div className="diario-sidebar-column">
          <div className="diario-card">
            <label className="diario-label">
              <Heart className="w-4 h-4 text-rose-400" /> Pontos de Gratidão
            </label>
            <textarea 
              rows="3"
              placeholder="Pelo que você é grato hoje?"
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
              className="diario-textarea"
            ></textarea>
          </div>

          <div className="diario-card">
            <label className="diario-label">
              <Lightbulb className="w-4 h-4 text-amber-400" /> Aprendizados
            </label>
            <textarea 
              rows="3"
              placeholder="O que você aprendeu hoje?"
              value={learnings}
              onChange={(e) => setLearnings(e.target.value)}
              className="diario-textarea"
            ></textarea>
          </div>

          <button type="submit" className="planejamento-primary-btn w-full py-3 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> Salvar Registro
          </button>
        </div>
      </form>
    </div>
  );
}