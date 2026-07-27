import { useState } from "react";
import "./BibliotecaLivros.css";
import { usePersistedState } from "../../../../hooks/usePersistedState"; 

export function BibliotecaLivros() {
  const [libraryStep, setLibraryStep] = useState("estantes"); // "estantes" | "livros" | "secoes" | "detalhe"
  const [selectedShelf, setSelectedShelf] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    shelf: "Lugares que Comi",
    book: "", 
    category: "Comida",
    placeName: "", 
    description: "",
    feelings: "",
    rating: 5,
    date: new Date().toISOString().slice(0, 10),
  });

  // Persistência com usePersistedState
  const [memoriesLibrary, setMemoriesLibrary] = usePersistedState("@orbita:memoriesLibrary", [
    {
      id: 1,
      shelf: "Lugares que Comi",
      book: "Mogi das Cruzes",
      category: "Comida",
      placeName: "Pipoquinha Mohangaba",
      description: "Comi a melhor pipoca artesanal caminhando pelo centro.",
      feelings: "Nostalgia e aconchego",
      rating: 5,
      date: "2026-06-15",
    },
    {
      id: 2,
      shelf: "Lugares que Visitei",
      book: "Rio de Janeiro",
      category: "Parque",
      placeName: "Parque Lage",
      description: "Manhã incrível tomando café ao lado da escola de artes.",
      feelings: "Paz e admiração",
      rating: 5,
      date: "2026-05-10",
    }
  ]);

  function handleFormChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleOpenCreateModal() {
    setEditingId(null);
    setFormData({
      shelf: selectedShelf || "Lugares que Comi",
      book: selectedBook || "",
      category: "Comida",
      placeName: "",
      description: "",
      feelings: "",
      rating: 5,
      date: new Date().toISOString().slice(0, 10),
    });
    setIsModalOpen(true);
  }

  function handleOpenEditModal(item) {
    setEditingId(item.id);
    setFormData({
      shelf: item.shelf,
      book: item.book,
      category: item.category,
      placeName: item.placeName,
      description: item.description,
      feelings: item.feelings,
      rating: item.rating,
      date: item.date,
    });
    setIsModalOpen(true);
  }

  function handleSaveMemory(e) {
    e.preventDefault();
    if (!formData.book || !formData.placeName) return;

    if (editingId) {
      // Atualizar memória existente
      setMemoriesLibrary(
        memoriesLibrary.map(item =>
          item.id === editingId ? { ...item, ...formData } : item
        )
      );
      // Atualiza também o item selecionado se estiver visualizando ele no momento
      if (selectedItem && selectedItem.id === editingId) {
        setSelectedItem({ ...selectedItem, ...formData });
      }
    } else {
      // Criar nova memória
      const newMemory = {
        id: Date.now(),
        ...formData,
      };
      setMemoriesLibrary([newMemory, ...memoriesLibrary]);
    }

    setIsModalOpen(false);
    setEditingId(null);
    setFormData({
      shelf: "Lugares que Comi",
      book: "",
      category: "Comida",
      placeName: "",
      description: "",
      feelings: "",
      rating: 5,
      date: new Date().toISOString().slice(0, 10),
    });
  }

  function handleDeleteMemory(id) {
    setMemoriesLibrary(memoriesLibrary.filter(item => item.id !== id));
    setLibraryStep("secoes");
    setSelectedItem(null);
  }

  return (
    <div className="memorias-library-container">
      {/* Barra de Ações Internas da Biblioteca */}
      <div className="library-top-bar">
        {/* Migalhas de Navegação (Breadcrumbs) */}
        <div className="library-breadcrumbs">
          <button onClick={() => { setLibraryStep("estantes"); setSelectedShelf(null); setSelectedBook(null); }}>
            📚 Estantes
          </button>
          {selectedShelf && (
            <>
              <span>/</span>
              <button onClick={() => { setLibraryStep("livros"); setSelectedBook(null); }}>{selectedShelf}</button>
            </>
          )}
          {selectedBook && (
            <>
              <span>/</span>
              <button onClick={() => setLibraryStep("secoes")}>{selectedBook}</button>
            </>
          )}
        </div>

        <button className="library-add-memory-btn" onClick={handleOpenCreateModal}>
          + Criar Degrau / Memória
        </button>
      </div>

      {/* PASSO 1: ESTANTES */}
      {libraryStep === "estantes" && (
        <div className="shelves-grid">
          {["Lugares que Comi", "Lugares que Visitei", "Leituras & Livros"].map((shelfName) => (
            <div 
              key={shelfName} 
              className="shelf-card"
              onClick={() => {
                setSelectedShelf(shelfName);
                setLibraryStep("livros");
              }}
            >
              <span className="shelf-icon">🪵</span>
              <h3>{shelfName}</h3>
              <p>{memoriesLibrary.filter(m => m.shelf === shelfName).length} registros na estante</p>
            </div>
          ))}
        </div>
      )}

      {/* PASSO 2: LIVROS (LOCAIS / CIDADES) */}
      {libraryStep === "livros" && (
        <div className="books-grid">
          {[...new Set(memoriesLibrary.filter(m => m.shelf === selectedShelf).map(m => m.book))].length > 0 ? (
            [...new Set(memoriesLibrary.filter(m => m.shelf === selectedShelf).map(m => m.book))].map((bookName) => (
              <div 
                key={bookName} 
                className="book-item-card"
                onClick={() => {
                  setSelectedBook(bookName);
                  setLibraryStep("secoes");
                }}
              >
                <span className="book-spine-icon">📕</span>
                <div>
                  <h4>{bookName}</h4>
                  <span>Abrir livro de memórias</span>
                </div>
              </div>
            ))
          ) : (
            <div className="financeiro-empty" style={{ gridColumn: "1 / -1" }}>
              Nenhum livro cadastrado nesta estante ainda. Clique em "+ Criar Degrau / Memória" para adicionar!
            </div>
          )}
        </div>
      )}

      {/* PASSO 3: PÁGINAS DO LIVRO (ESTABELECIMENTOS / ITENS) */}
      {libraryStep === "secoes" && (
        <div className="book-pages-container">
          <div className="book-section-title">
            <h3>Páginas do Livro: {selectedBook}</h3>
            <p>Selecione uma página para ler os detalhes da memória.</p>
          </div>
          <div className="pages-list">
            {memoriesLibrary
              .filter(m => m.shelf === selectedShelf && m.book === selectedBook)
              .map(item => (
                <div 
                  key={item.id} 
                  className="memory-book-page"
                  onClick={() => {
                    setSelectedItem(item);
                    setLibraryStep("detalhe");
                  }}
                >
                  <div className="page-header-info">
                    <span className="page-category-tag">{item.category}</span>
                    <span className="page-date">{item.date}</span>
                  </div>
                  <h4>{item.placeName}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* PASSO 4: LEITOR DA MEMÓRIA */}
      {libraryStep === "detalhe" && selectedItem && (
        <div className="memory-reader-view">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <button className="back-to-book-btn" onClick={() => setLibraryStep("secoes")}>
              ← Voltar ao Índice do Livro
            </button>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={() => handleOpenEditModal(selectedItem)}
                style={{
                  background: "rgba(124, 58, 237, 0.1)",
                  border: "1px solid rgba(124, 58, 237, 0.3)",
                  color: "#c084fc",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: "500"
                }}
              >
                ✏️ Editar Página
              </button>

              <button
                type="button"
                onClick={() => handleDeleteMemory(selectedItem.id)}
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#f87171",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: "500"
                }}
              >
                🗑️ Excluir Página
              </button>
            </div>
          </div>

          <div className="book-open-spread">
            <span className="book-page-badge">Página de Memória</span>
            <h2>{selectedItem.placeName}</h2>
            <p className="book-sublocation">📍 {selectedItem.book} · Categoria: {selectedItem.category}</p>
            
            <div className="book-content-block">
              <strong>O que aconteceu:</strong>
              <p>{selectedItem.description}</p>
            </div>

            <div className="book-content-block">
              <strong>O que eu senti:</strong>
              <p>{selectedItem.feelings}</p>
            </div>

            <div className="book-meta-footer">
              <span>⭐ Nota: {selectedItem.rating}/5</span>
              <span>📅 {selectedItem.date}</span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CRIAÇÃO / EDIÇÃO */}
      {isModalOpen && (
        <div className="financeiro-modal-overlay">
          <div className="financeiro-modal">
            <h2>{editingId ? "Editar memória na Biblioteca" : "Criar nova memória na Biblioteca"}</h2>
            <p>{editingId ? "Atualize as informações desta página." : "Defina a estante, o livro (local/cidade) e os detalhes do momento."}</p>

            <form className="financeiro-form" onSubmit={handleSaveMemory}>
              <label>
                Estante
                <select name="shelf" value={formData.shelf} onChange={handleFormChange}>
                  <option value="Lugares que Comi">Lugares que Comi</option>
                  <option value="Lugares que Visitei">Lugares que Visitei</option>
                  <option value="Leituras & Livros">Leituras & Livros</option>
                </select>
              </label>

              <label>
                Livro / Local (Ex: Mogi das Cruzes, Rio de Janeiro)
                <input
                  name="book"
                  type="text"
                  placeholder="Ex.: Mogi das Cruzes"
                  value={formData.book}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Categoria / Seção (Ex: Restaurante, Parque, Livro)
                <input
                  name="category"
                  type="text"
                  placeholder="Ex.: Restaurante"
                  value={formData.category}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Nome do Local / Item (Ex: Pipoquinha Mohangaba)
                <input
                  name="placeName"
                  type="text"
                  placeholder="Ex.: Pipoquinha Mohangaba"
                  value={formData.placeName}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                O que aconteceu?
                <textarea
                  name="description"
                  rows="3"
                  style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.04)", border: "1px solid var(--color-border)", borderRadius: "12px", color: "#f8fafc", font: "inherit" }}
                  value={formData.description}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                Como você se sentiu?
                <input
                  name="feelings"
                  type="text"
                  placeholder="Ex.: Nostalgia e aconchego"
                  value={formData.feelings}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Nota (1 a 5)
                <input
                  name="rating"
                  type="number"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Data
                <input
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <div className="financeiro-modal-actions" style={{ gridColumn: "1 / -1", marginTop: "12px" }}>
                <button type="button" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit">{editingId ? "Salvar Alterações" : "Salvar na Biblioteca"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BibliotecaLivros;