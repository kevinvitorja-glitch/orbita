import { useState } from "react";
import Card from "../../components/Card/Card";
import "./Financeiro.css";
import Modal from "../../components/Modal/Modal";
import EstatisticasFinanceiras from "./components/EstatisticasFinanceiras/EstatisticasFinanceiras";
import { usePersistedState } from "../../hooks/usePersistedState";

const formatCurrency = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

function Financeiro() {
  const [activeTab, setActiveTab] = useState("geral"); // "geral" | "estatisticas"
  const [transactions, setTransactions] = usePersistedState("@orbita:finances", []);
  const [editingId, setEditingId] = useState(null);
  const [typeFilter, setTypeFilter] = useState("todos");
  const [categoryFilter, setCategoryFilter] = useState("todas");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    type: "entrada",
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
  });

  // Totais Gerais
  const income = transactions
    .filter((transaction) => transaction.type === "entrada")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.type === "saida")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = income - expense;

  // Lista de Categorias Únicas para o Filtro
  const categories = [
    ...new Set(transactions.map((transaction) => transaction.category)),
  ];

  // Transações Filtradas
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType =
      typeFilter === "todos" || transaction.type === typeFilter;

    const matchesCategory =
      categoryFilter === "todas" || transaction.category === categoryFilter;

    return matchesType && matchesCategory;
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function resetForm() {
    setFormData({
      type: "entrada",
      amount: "",
      category: "",
      description: "",
      date: new Date().toISOString().slice(0, 10),
    });
    setEditingId(null);
    setIsModalOpen(false);
  }

  function fillForm(transaction) {
    setFormData({
      type: transaction.type,
      amount: transaction.amount.toString().replace(".", ","),
      category: transaction.category,
      description: transaction.description,
      date: transaction.date,
    });

    setEditingId(transaction.id);
    setIsModalOpen(true);
  }

  function deleteTransaction(id) {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );
    setTransactions(updatedTransactions);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const amount = Number(formData.amount.replace(",", "."));

    if (!amount || amount <= 0) {
      return;
    }

    if (editingId) {
      const updatedTransactions = transactions.map((transaction) =>
        transaction.id === editingId
          ? {
              ...transaction,
              ...formData,
              amount,
            }
          : transaction
      );

      setTransactions(updatedTransactions);
      setEditingId(null);
      setIsModalOpen(false);
      resetForm();
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount,
    };

    setTransactions([newTransaction, ...transactions]);
    resetForm();
  }

  return (
    <main className="financeiro-page">
      <header className="financeiro-header">
        <div>
          <p className="financeiro-eyebrow">Visão financeira</p>
          <h1>Financeiro</h1>
          <p className="financeiro-description">
            Acompanhe seu dinheiro e organize suas movimentações.
          </p>
        </div>

        {/* NAVEGAÇÃO POR ABAS (MISSÃO 034) */}
        <div className="financeiro-tab-selector" style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
          <button
            className={`financeiro-category-button ${activeTab === "geral" ? "active" : ""}`}
            onClick={() => setActiveTab("geral")}
          >
            Visão Geral
          </button>
          <button
            className={`financeiro-category-button ${activeTab === "estatisticas" ? "active" : ""}`}
            onClick={() => setActiveTab("estatisticas")}
          >
            Estatísticas & Análises
          </button>
        </div>
      </header>

      {/* ABA 1: VISÃO GERAL */}
      {activeTab === "geral" && (
        <>
          <Card>
            <section className="financeiro-balance">
              <p>Saldo atual</p>
              <strong>{formatCurrency(balance)}</strong>
              <span>Seu saldo é calculado pelas movimentações registradas.</span>
            </section>
          </Card>

          <section className="financeiro-summary">
            <Card>
              <div className="financeiro-summary-card finance-income">
                <p>Entradas</p>
                <strong>{formatCurrency(income)}</strong>
                <span>
                  {transactions.filter((item) => item.type === "entrada").length}{" "}
                  registradas
                </span>
              </div>
            </Card>

            <Card>
              <div className="financeiro-summary-card finance-expense">
                <p>Saídas</p>
                <strong>{formatCurrency(expense)}</strong>
                <span>
                  {transactions.filter((item) => item.type === "saida").length}{" "}
                  registradas
                </span>
              </div>
            </Card>
          </section>

          {/* FORMULÁRIO DE NOVA MOVIMENTAÇÃO */}
          <Card>
            <section className="financeiro-form-section">
              <div>
                <h2>Nova movimentação</h2>
                <p>Registre uma entrada ou uma saída.</p>
              </div>

              <form className="financeiro-form" onSubmit={handleSubmit}>
                <label>
                  Tipo
                  <select name="type" value={formData.type} onChange={handleChange}>
                    <option value="entrada">Entrada</option>
                    <option value="saida">Saída</option>
                  </select>
                </label>

                <label>
                  Valor
                  <input
                    name="amount"
                    type="text"
                    inputMode="decimal"
                    placeholder="0,00"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Categoria
                  <input
                    name="category"
                    type="text"
                    placeholder="Ex.: Alimentação"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Descrição
                  <input
                    name="description"
                    type="text"
                    placeholder="Ex.: Almoço"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Data
                  <input
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </label>

                <button className="financeiro-submit" type="submit">
                  Adicionar movimentação
                </button>
              </form>
            </section>
          </Card>

          <section className="financeiro-content">
            {/* SEÇÃO DE CATEGORIAS (MANTIDA) */}
            <Card>
              <div className="financeiro-section">
                <div>
                  <h2>Categorias</h2>
                  <p>Organize suas movimentações por categoria.</p>
                </div>

                {categories.length > 0 ? (
                  <div className="financeiro-categories">
                    <button
                      className={`financeiro-category-button ${
                        categoryFilter === "todas" ? "active" : ""
                      }`}
                      onClick={() => setCategoryFilter("todas")}
                    >
                      Todas
                    </button>

                    {categories.map((category) => (
                      <button
                        key={category}
                        className={`financeiro-category-button ${
                          categoryFilter === category ? "active" : ""
                        }`}
                        onClick={() => setCategoryFilter(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="financeiro-empty">
                    Nenhuma categoria registrada
                  </span>
                )}
              </div>
            </Card>

            {/* HISTÓRICO DE MOVIMENTAÇÕES */}
            <Card>
              <div className="financeiro-section financeiro-history">
                <div>
                  <h2>Últimas movimentações</h2>
                  <p>Seu histórico financeiro aparece aqui.</p>
                </div>

                <div className="financeiro-filters">
                  <button
                    className={typeFilter === "todos" ? "active" : ""}
                    onClick={() => setTypeFilter("todos")}
                    type="button"
                  >
                    Todas
                  </button>

                  <button
                    className={typeFilter === "entrada" ? "active" : ""}
                    onClick={() => setTypeFilter("entrada")}
                    type="button"
                  >
                    Entradas
                  </button>

                  <button
                    className={typeFilter === "saida" ? "active" : ""}
                    onClick={() => setTypeFilter("saida")}
                    type="button"
                  >
                    Saídas
                  </button>
                </div>

                {filteredTransactions.length > 0 ? (
                  <ul className="financeiro-transaction-list">
                    {filteredTransactions.map((transaction) => (
                      <li key={transaction.id} className="financeiro-transaction-item">
                        <div className="financeiro-transaction-info">
                          <strong>{transaction.description}</strong>
                          <span>
                            {transaction.category} ·{" "}
                            {new Date(
                              `${transaction.date}T00:00:00`
                            ).toLocaleDateString("pt-BR")}
                          </span>
                        </div>

                        <div className="financeiro-transaction-right">
                          <b
                            className={
                              transaction.type === "entrada"
                                ? "transaction-income"
                                : "transaction-expense"
                            }
                          >
                            {transaction.type === "entrada" ? "+" : "-"}{" "}
                            {formatCurrency(transaction.amount)}
                          </b>

                          <div className="financeiro-transaction-actions">
                            <button
                              type="button"
                              className="financeiro-action-btn"
                              onClick={() => fillForm(transaction)}
                            >
                              ✏️ Editar
                            </button>
                            <button
                              type="button"
                              className="financeiro-action-btn delete"
                              onClick={() => deleteTransaction(transaction.id)}
                            >
                              🗑️ Excluir
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="financeiro-empty">
                    Nenhuma movimentação registrada
                  </span>
                )}
              </div>
            </Card>
          </section>
        </>
      )}

      {/* ABA 2: ESTATÍSTICAS & ANÁLISES */}
      {activeTab === "estatisticas" && (
        <EstatisticasFinanceiras transactions={transactions} />
      )}

      {/* MODAL DE EDIÇÃO */}
      {isModalOpen && (
        <Modal onClose={resetForm}>
          <h2>Editando: {formData.description || "Movimentação"}</h2>
          <p>Faça as alterações desejadas e clique em "Salvar alterações".</p>

          <form className="financeiro-form" onSubmit={handleSubmit}>
            <label>
              Tipo
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </select>
            </label>

            <label>
              Valor
              <input
                name="amount"
                type="text"
                inputMode="decimal"
                placeholder="0,00"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Categoria
              <input
                name="category"
                type="text"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Descrição
              <input
                name="description"
                type="text"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Data
              <input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </label>

            <div className="financeiro-modal-actions">
              <button type="button" onClick={resetForm}>
                Cancelar
              </button>
              <button type="submit">Salvar alterações</button>
            </div>
          </form>
        </Modal>
      )}
    </main>
  );
}

export default Financeiro;