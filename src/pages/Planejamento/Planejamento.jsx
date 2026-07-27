import { useState } from 'react';
import { Target, CalendarDays, Plus, TrendingUp, Sparkles, X, MapPin, Utensils, Car, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { usePersistedState } from '../../hooks/usePersistedState';
import { TodayFocus } from './components/TodayFocus/TodayFocus';
import { AgendaList } from './components/AgendaList/AgendaList';
import { HabitTracker } from './components/HabitTracker/HabitTracker';
import { TaskChecklist } from './components/TaskChecklist/TaskChecklist';
import './Planejamento.css';

export function Planejamento() {
  const [activeTab, setActiveTab] = useState('goals');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null); // Estado para o pop-up de detalhes

  // Metas de longo prazo com dados de acompanhamento temporal (Persistido)
  const [goals, setGoals] = usePersistedState('@orbita:planning-goals', [
    {
      id: 1,
      title: 'Comprar Carro Novo',
      category: 'Bens Materiais',
      details: 'Prazo: 12 meses',
      targetAmount: 45000,
      monthlyNeeded: 3200,
      elapsedMonths: 3,
      totalMonths: 12,
      currentSaved: 8000, // Deveria ser 9.600 (3 * 3.200) -> Gatilho de aviso
      feasibility: 'Viável com 75% da sua capacidade de poupança',
      statusAlert: 'Atenção: Você está um pouco abaixo do ritmo ideal para o 3º mês (faltam R$ 1.600 no acumulado).'
    },
    {
      id: 2,
      title: 'Jantar no Outback (Mogi das Cruzes)',
      category: 'Experiência',
      details: 'Repetindo consumo anterior das Memórias',
      targetAmount: 250,
      monthlyNeeded: 250,
      elapsedMonths: 1,
      totalMonths: 1,
      currentSaved: 250,
      feasibility: 'Perfeitamente alinhado ao orçamento do mês',
      statusAlert: 'Meta em dia! Pronto para execução conforme histórico das Memórias.'
    }
  ]);

  // Estados do formulário de criação
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('material');
  const [materialCost, setMaterialCost] = useState('');
  const [materialMonths, setMaterialMonths] = useState('');
  const [travelDest, setTravelDest] = useState('');
  const [hotelNightCost, setHotelNightCost] = useState('');
  const [travelNights, setTravelNights] = useState('');
  const [travelFoodBudget, setTravelFoodBudget] = useState('');
  const [expLocation, setExpLocation] = useState('Outback - Mogi das Cruzes');
  const [expMode, setExpMode] = useState('repeat');
  const [expBudget, setExpBudget] = useState('');

  const handleCreateGoal = (e) => {
    e.preventDefault();
    let calculatedTotal = 0;
    let monthly = 0;
    let subtitle = '';
    let finalTitle = newTitle;
    let months = 12;

    if (newCategory === 'material') {
      calculatedTotal = parseFloat(materialCost) || 0;
      months = parseInt(materialMonths) || 1;
      monthly = Math.round(calculatedTotal / months);
      subtitle = `Prazo: ${months} meses`;
    } else if (newCategory === 'travel') {
      const hotelTotal = (parseFloat(hotelNightCost) || 0) * (parseInt(travelNights) || 1);
      const foodTotal = (parseFloat(travelFoodBudget) || 0) * (parseInt(travelNights) || 1);
      calculatedTotal = hotelTotal + foodTotal;
      months = 3; // Padrão de 3 meses para poupar
      monthly = Math.round(calculatedTotal / months);
      finalTitle = `Viagem para ${travelDest}`;
      subtitle = `${travelNights} noites em ${travelDest}`;
    } else if (newCategory === 'experience') {
      calculatedTotal = parseFloat(expBudget) || 250;
      monthly = calculatedTotal;
      months = 1;
      finalTitle = `Experiência: ${newTitle || 'Jantar especial'}`;
      subtitle = expMode === 'repeat' ? `Repetindo em ${expLocation}` : `Novo roteiro em ${expLocation}`;
    }

    const newGoalObj = {
      id: Date.now(),
      title: finalTitle,
      category: newCategory === 'material' ? 'Bens Materiais' : newCategory === 'travel' ? 'Viagem' : 'Experiência',
      details: subtitle,
      targetAmount: calculatedTotal,
      monthlyNeeded: monthly,
      elapsedMonths: 0,
      totalMonths: months,
      currentSaved: 0,
      feasibility: monthly > 3000 ? 'Requer atenção nos gastos fixos' : 'Meta viável pelo seu histórico financeiro',
      statusAlert: 'Planejamento recém-criado. Pronto para iniciar os aportes.'
    };

    setGoals([newGoalObj, ...goals]);
    setNewTitle('');
    setMaterialCost('');
    setMaterialMonths('');
    setTravelDest('');
    setHotelNightCost('');
    setTravelNights('');
    setTravelFoodBudget('');
    setExpBudget('');
    setIsModalOpen(false);
  };

  return (
    <div className="planejamento-page">
      <div className="planejamento-top-header">
        <div>
          <h1 className="planejamento-title">Planejamento & Futuro</h1>
          <p className="planejamento-subtitle">Projete suas metas, alinhe suas finanças e organize o seu tempo.</p>
        </div>

        <div className="planejamento-view-switcher">
          <button 
            className={`view-switcher-btn ${activeTab === 'goals' ? 'active' : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            <Target className="w-4 h-4" />
            <span>Metas & Futuro</span>
          </button>
          
          <button 
            className={`view-switcher-btn ${activeTab === 'daily' ? 'active' : ''}`}
            onClick={() => setActiveTab('daily')}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Rotina Diária</span>
          </button>
        </div>
      </div>

      {activeTab === 'daily' ? (
        <div className="planejamento-content animate-fade-in">
          <TodayFocus />
          <AgendaList />
          <HabitTracker />
          <TaskChecklist />
        </div>
      ) : (
        <div className="planejamento-content animate-fade-in">
          
          <div className="goals-dashboard-header">
            <div className="goals-dashboard-intro">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>Seus Grandes Planos para o Futuro (Clique em um card para detalhar)</span>
            </div>
            <button 
              className="planejamento-primary-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" /> Novo Planejamento
            </button>
          </div>

          <div className="goals-grid">
            {goals.map((goal) => (
              <div 
                key={goal.id} 
                className="goal-card clickable"
                onClick={() => setSelectedGoal(goal)}
              >
                <div className="goal-card-top">
                  <span className="goal-category-badge">{goal.category}</span>
                  <span className="goal-deadline">{goal.details}</span>
                </div>
                
                <h3 className="goal-title">{goal.title}</h3>
                
                <div className="goal-financial-box">
                  <div className="goal-financial-info">
                    <span className="label">Custo Estimado</span>
                    <span className="value">R$ {goal.targetAmount.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="goal-financial-divider"></div>
                  <div className="goal-financial-info">
                    <span className="label">Poupança Mensal</span>
                    <span className="value highlight">R$ {goal.monthlyNeeded.toLocaleString('pt-BR')} /mês</span>
                  </div>
                </div>

                <div className="goal-feasibility-footer">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>{goal.feasibility}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* POP-UP DETALHADO DA META SELECIONADA */}
      {selectedGoal && (
        <div className="modal-overlay" onClick={() => setSelectedGoal(null)}>
          <div className="modal-card detail-modal animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="detail-header-title-wrapper">
                <span className="goal-category-badge">{selectedGoal.category}</span>
                <h3>{selectedGoal.title}</h3>
              </div>
              <button onClick={() => setSelectedGoal(null)} className="modal-close-btn">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="goal-detail-body">
              {/* Progresso de Tempo */}
              <div className="detail-progress-box">
                <div className="detail-progress-info">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span>Tempo decorrido: <strong>{selectedGoal.elapsedMonths} de {selectedGoal.totalMonths} meses</strong></span>
                  </div>
                  <span className="text-xs text-purple-400 font-semibold">
                    {Math.round((selectedGoal.elapsedMonths / selectedGoal.totalMonths) * 100)}% do prazo
                  </span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${(selectedGoal.elapsedMonths / selectedGoal.totalMonths) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Comparativo Financeiro Acumulado */}
              <div className="detail-metrics-grid">
                <div className="detail-metric-card">
                  <span className="label">Já Poupado (Real)</span>
                  <span className="value text-emerald-400">R$ {selectedGoal.currentSaved.toLocaleString('pt-BR')}</span>
                </div>
                <div className="detail-metric-card">
                  <span className="label">Esperado até Aqui</span>
                  <span className="value">R$ {(selectedGoal.monthlyNeeded * selectedGoal.elapsedMonths).toLocaleString('pt-BR')}</span>
                </div>
                <div className="detail-metric-card">
                  <span className="label">Meta Total</span>
                  <span className="value">R$ {selectedGoal.targetAmount.toLocaleString('pt-BR')}</span>
                </div>
              </div>

              {/* Caixa de Alerta Inteligente */}
              <div className="goal-alert-box">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-slate-200 text-xs">Análise do Segundo Cérebro</span>
                  <p className="text-xs text-slate-300 m-0">{selectedGoal.statusAlert}</p>
                </div>
              </div>

              <div className="feasibility-note">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{selectedGoal.feasibility}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button onClick={() => setSelectedGoal(null)} className="planejamento-primary-btn w-full">
                Fechar Detalhes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CRIAÇÃO DE NOVO PLANEJAMENTO */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card animate-fade-in">
            <div className="modal-header">
              <h3>Criar Novo Planejamento</h3>
              <button onClick={() => setIsModalOpen(false)} className="modal-close-btn">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="modal-form">
              <div className="form-group">
                <label>Qual é a natureza do seu planejamento?</label>
                <div className="category-selector-grid">
                  <button
                    type="button"
                    className={`cat-option-btn ${newCategory === 'material' ? 'active' : ''}`}
                    onClick={() => setNewCategory('material')}
                  >
                    <Car className="w-4 h-4" />
                    <span>Bem Material</span>
                  </button>
                  <button
                    type="button"
                    className={`cat-option-btn ${newCategory === 'travel' ? 'active' : ''}`}
                    onClick={() => setNewCategory('travel')}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Viagem</span>
                  </button>
                  <button
                    type="button"
                    className={`cat-option-btn ${newCategory === 'experience' ? 'active' : ''}`}
                    onClick={() => setNewCategory('experience')}
                  >
                    <Utensils className="w-4 h-4" />
                    <span>Experiência</span>
                  </button>
                </div>
              </div>

              {newCategory === 'material' && (
                <>
                  <div className="form-group">
                    <label>Nome do Bem (ex: Comprar Carro)</label>
                    <input type="text" placeholder="Ex: Comprar Carro Novo" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Valor Total (R$)</label>
                      <input type="number" placeholder="Ex: 45000" value={materialCost} onChange={(e) => setMaterialCost(e.target.value)} required />
                    </div>
                    <div className="form-group">
                      <label>Prazo (meses)</label>
                      <input type="number" placeholder="Ex: 12" value={materialMonths} onChange={(e) => setMaterialMonths(e.target.value)} required />
                    </div>
                  </div>
                </>
              )}

              {newCategory === 'travel' && (
                <>
                  <div className="form-group">
                    <label>Destino da Viagem</label>
                    <input type="text" placeholder="Ex: Campos do Jordão" value={travelDest} onChange={(e) => setTravelDest(e.target.value)} required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Diária do Hotel (R$)</label>
                      <input type="number" placeholder="Ex: 350" value={hotelNightCost} onChange={(e) => setHotelNightCost(e.target.value)} required />
                    </div>
                    <div className="form-group">
                      <label>Noites</label>
                      <input type="number" placeholder="Ex: 4" value={travelNights} onChange={(e) => setTravelNights(e.target.value)} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Gasto Diário Alimentação (R$)</label>
                    <input type="number" placeholder="Ex: 150" value={travelFoodBudget} onChange={(e) => setTravelFoodBudget(e.target.value)} required />
                  </div>
                </>
              )}

              {newCategory === 'experience' && (
                <>
                  <div className="form-group">
                    <label>O que deseja fazer?</label>
                    <input type="text" placeholder="Ex: Jantar no Outback" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Localização (Memórias)</label>
                    <input type="text" value={expLocation} onChange={(e) => setExpLocation(e.target.value)} required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Estilo</label>
                      <select value={expMode} onChange={(e) => setExpMode(e.target.value)}>
                        <option value="repeat">Repetir consumo anterior</option>
                        <option value="new">Adicionar itens novos</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Orçamento (R$)</label>
                      <input type="number" placeholder="Ex: 250" value={expBudget} onChange={(e) => setExpBudget(e.target.value)} required />
                    </div>
                  </div>
                </>
              )}

              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancelar</button>
                <button type="submit" className="planejamento-primary-btn">Simular e Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Planejamento;