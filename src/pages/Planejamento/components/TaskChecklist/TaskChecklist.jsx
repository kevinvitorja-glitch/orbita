import { useState } from 'react';
import { ListTodo, Plus, Check, Trash2 } from 'lucide-react';
import { usePersistedState } from '../../../../hooks/usePersistedState';
import './TaskChecklist.css';

export function TaskChecklist() {
  const [tasks, setTasks] = usePersistedState('@orbita:task-checklist-tasks', [
    { id: 1, title: 'Revisar componentes do Design System', completed: true, priority: 'alta' },
    { id: 2, title: 'Atualizar documentação de arquitetura', completed: false, priority: 'media' },
    { id: 3, title: 'Limpar workspace e organizar arquivos', completed: false, priority: 'baixa' },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState('media');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTitle.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now(), title: newTitle, completed: false, priority: newPriority }
      ]);
      setNewTitle('');
      setNewPriority('media');
      setIsAdding(false);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="task-checklist-card">
      <div className="task-checklist-header">
        <div className="task-checklist-title-wrapper">
          <div className="task-checklist-icon">
            <ListTodo className="w-5 h-5" />
          </div>
          <div>
            <h3 className="task-checklist-heading">Checklist & Prioridades</h3>
            <p className="task-checklist-subtitle">Tarefas rápidas do dia</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="task-checklist-toggle-btn"
        >
          <Plus className="w-4 h-4 mr-1" /> Nova Tarefa
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAddTask} className="task-checklist-form">
          <input
            type="text"
            placeholder="O que precisa ser feito?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="task-checklist-input"
            required
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            className="task-checklist-select"
          >
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
          <button type="submit" className="task-checklist-submit">Adicionar</button>
        </form>
      )}

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <p className="tasks-empty">Nenhuma tarefa pendente no momento.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-item-left" onClick={() => toggleTask(task.id)}>
                <div className="task-checkbox">
                  {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className="task-title">{task.title}</span>
              </div>

              <div className="task-meta">
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority}
                </span>
                <button onClick={() => deleteTask(task.id)} className="task-delete-btn">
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

export default TaskChecklist;