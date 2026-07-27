import { useState, useMemo } from 'react';
import { usePersistedState } from "../../../../hooks/usePersistedState";
import './CategoryBudget.css';

export default function CategoryBudget({ transactions }) {
  const [budgets, setBudgets] = usePersistedState('@orbita:budgets', {});
  const [editingCategory, setEditingCategory] = useState(null);
  const [editValue, setEditValue] = useState('');

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const budgetStats = useMemo(() => {
    const stats = {};

    // Mapeia todas as categorias registradas nas movimentações
    transactions.forEach((t) => {
      if (t.category && !stats[t.category]) {
        stats[t.category] = 0;
      }
    });

    // Soma apenas os valores de saída (gastos)
    transactions.forEach((t) => {
      if (t.type === 'saida' && t.category) {
        stats[t.category] += Number(t.amount || 0);
      }
    });

    return Object.keys(stats).map((category) => {
      const spent = stats[category];
      const limit = budgets[category] || 0;
      const percentage = limit > 0 ? Math.round((spent / limit) * 100) : 0;

      let status = 'normal';
      if (percentage >= 100) status = 'exceeded';
      else if (percentage >= 80) status = 'warning';

      return { category, spent, limit, percentage, status };
    }).sort((a, b) => b.spent - a.spent);
  }, [transactions, budgets]);

  const handleEdit = (category, currentLimit) => {
    setEditingCategory(category);
    setEditValue(currentLimit > 0 ? currentLimit.toString() : '');
  };

  const handleSave = (category) => {
    const value = parseFloat(editValue.replace(',', '.'));
    if (!isNaN(value) && value >= 0) {
      setBudgets((prev) => ({ ...prev, [category]: value }));
    }
    setEditingCategory(null);
    setEditValue('');
  };

  const handleCancel = () => {
    setEditingCategory(null);
    setEditValue('');
  };

  return (
    <div className="category-budget">
      <div className="category-budget-header">
        <h3>Orçamento por Categoria</h3>
        <span className="budget-subtitle">Defina limites para seus gastos</span>
      </div>

      {budgetStats.length === 0 ? (
        <span className="financeiro-empty">
          Nenhuma categoria/movimentação registrada para definir orçamentos.
        </span>
      ) : (
        <div className="budget-list">
          {budgetStats.map(({ category, spent, limit, percentage, status }) => (
            <div key={category} className="budget-item">
              <div className="budget-info">
                <span className="budget-category-name">{category}</span>
                
                {editingCategory === category ? (
                  <div className="budget-edit-form">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="0,00"
                      autoFocus
                    />
                    <button onClick={() => handleSave(category)} className="btn-icon save" title="Salvar">
                      ✓
                    </button>
                    <button onClick={handleCancel} className="btn-icon cancel" title="Cancelar">
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="budget-values">
                    <span className={`budget-spent ${status === 'exceeded' ? 'danger' : ''}`}>
                      {formatCurrency(spent)}
                    </span>
                    <span className="budget-separator">/</span>
                    <span 
                      className="budget-limit" 
                      onClick={() => handleEdit(category, limit)} 
                      title="Clique para definir o limite"
                    >
                      {limit > 0 ? formatCurrency(limit) : 'Definir teto'}
                      <span style={{ fontSize: '12px', marginLeft: '4px' }}>✏️</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="budget-progress-track">
                <div 
                  className={`budget-progress-fill status-${status}`} 
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
              
              {limit > 0 && (
                <div className="budget-percentage">
                  {percentage}% consumido
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}