import { useMemo } from 'react';
import Card from '../../../../components/Card/Card';
import GastosChart from '../GastosChart/GastosChart';
import CategoryBudget from '../CategoryBudget/CategoryBudget';
import './EstatisticasFinanceiras.css';

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

export default function EstatisticasFinanceiras({ transactions }) {
  // Processamento dos dados do mês atual
  const stats = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7);

    const monthTransactions = transactions.filter((t) =>
      t.date?.startsWith(currentMonth)
    );

    const income = monthTransactions
      .filter((t) => t.type === 'entrada')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const expense = monthTransactions
      .filter((t) => t.type === 'saida')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const savings = income - expense;
    
    // Taxa de Poupança / Economia (%)
    const savingsRate = income > 0 ? Math.max(0, Math.round((savings / income) * 100)) : 0;

    // Agrupamento por Categoria
    const categoriesMap = monthTransactions
      .filter((t) => t.type === 'saida' && t.category)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount || 0);
        return acc;
      }, {});

    const categoryStats = Object.entries(categoriesMap)
      .map(([category, value]) => ({
        category,
        value,
        percentage: expense > 0 ? (value / expense) * 100 : 0,
      }))
      .sort((a, b) => b.value - a.value);

    // Maior gasto do mês
    const topCategory = categoryStats[0] || null;

    return {
      income,
      expense,
      savings,
      savingsRate,
      categoryStats,
      topCategory,
      totalCount: monthTransactions.length,
    };
  }, [transactions]);

  return (
    <div className="estatisticas-container">
      {/* Cards de Destaque / KPIs */}
      <div className="estatisticas-kpi-grid">
        <Card>
          <div className="kpi-card">
            <span className="kpi-title">Taxa de Economia</span>
            <strong className={`kpi-value ${stats.savingsRate > 0 ? 'success' : ''}`}>
              {stats.savingsRate}%
            </strong>
            <span className="kpi-subtext">Do total de receitas salvas</span>
          </div>
        </Card>

        <Card>
          <div className="kpi-card">
            <span className="kpi-title">Maior Categoria</span>
            <strong className="kpi-value warning">
              {stats.topCategory ? stats.topCategory.category : '—'}
            </strong>
            <span className="kpi-subtext">
              {stats.topCategory ? formatCurrency(stats.topCategory.value) : 'Sem gastos no mês'}
            </span>
          </div>
        </Card>
      </div>

      {/* Resumo Consolidado do Mês */}
      <Card>
        <div className="estatisticas-header-block">
          <h2>Resumo Mensal</h2>
          <p>Balanço das entradas e saídas do mês vigente.</p>
        </div>

        <div className="estatisticas-summary-row">
          <div className="summary-item">
            <span>Receitas</span>
            <strong className="text-income">{formatCurrency(stats.income)}</strong>
          </div>
          <div className="summary-item">
            <span>Despesas</span>
            <strong className="text-expense">{formatCurrency(stats.expense)}</strong>
          </div>
          <div className="summary-item">
            <span>Saldo Líquido</span>
            <strong>{formatCurrency(stats.savings)}</strong>
          </div>
        </div>
      </Card>

      {/* Distribuição por Categoria */}
      <Card>
        <div className="estatisticas-header-block">
          <h2>Distribuição de Gastos</h2>
          <p>Proporção visual de saídas por categoria.</p>
        </div>
        <GastosChart data={stats.categoryStats} />
      </Card>

      {/* Orçamentos por Categoria */}
      <Card>
        <CategoryBudget transactions={transactions} />
      </Card>
    </div>
  );
}