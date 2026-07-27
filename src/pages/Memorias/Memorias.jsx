import { useState } from "react";
import "./Memorias.css";
import BibliotecaLivros from "./components/BibliotecaLivros/BibliotecaLivros";
import { DiarioTab } from "./components/DiarioTab/DiarioTab";
import { usePersistedState } from "../../hooks/usePersistedState";

const moods = [
  { label: "Feliz", emoji: "😄" },
  { label: "Bem", emoji: "🙂" },
  { label: "Normal", emoji: "😐" },
  { label: "Triste", emoji: "😔" },
  { label: "Cansado", emoji: "😫" },
];

const memoryTypes = [
  { label: "Momento", emoji: "✨" },
  { label: "Livro", emoji: "📚" },
  { label: "Cidade", emoji: "🏙️" },
  { label: "País", emoji: "🌍" },
  { label: "Restaurante", emoji: "🍴" },
  { label: "Comida", emoji: "🍽️" },
  { label: "Lugar", emoji: "📍" },
  { label: "Música", emoji: "🎵" },
];

const ratings = [
  { value: "0", label: "Sem nota" },
  { value: "0.5", label: "★½ — 0,5 estrela" },
  { value: "1", label: "★ — 1 estrela" },
  { value: "1.5", label: "★½ — 1,5 estrelas" },
  { value: "2", label: "★★ — 2 estrelas" },
  { value: "2.5", label: "★★½ — 2,5 estrelas" },
  { value: "3", label: "★★★ — 3 estrelas" },
  { value: "3.5", label: "★★★½ — 3,5 estrelas" },
  { value: "4", label: "★★★★ — 4 estrelas" },
  { value: "4.5", label: "★★★★½ — 4,5 estrelas" },
  { value: "5", label: "★★★★★ — 5 estrelas" },
];

function formatRating(value) {
  const rating = Number(value) || 0;

  if (rating === 0) {
    return "Sem nota";
  }

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return `${"★".repeat(fullStars)}${hasHalfStar ? "½" : ""}${"☆".repeat(
    emptyStars
  )}`;
}

function Memorias() {
  const [activeView, setActiveView] = useState("lista"); // "lista" | "biblioteca" | "diario"
  const [memories, setMemories] = usePersistedState("@orbita:memories", []);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    type: "Momento",
    tituloItem: "",
    autorOrDetalhe: "",
    text: "",
    mood: "Feliz",
    rating: "0",
    date: new Date().toISOString().slice(0, 10),
  });

  const visibleMemories = memories.filter((memory) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Favoritos") return memory.isFavorite;
    return memory.type === activeFilter;
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    setSelectedImage(URL.createObjectURL(file));
  }

  function handleEdit(memory) {
    setEditingId(memory.id);
    setFormData({
      type: memory.type,
      tituloItem: memory.tituloItem || "",
      autorOrDetalhe: memory.autorOrDetalhe || "",
      text: memory.text,
      mood: memory.mood,
      rating: String(memory.rating),
      date: memory.date,
    });
    setSelectedImage(memory.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingId(null);
    setFormData({
      type: "Momento",
      tituloItem: "",
      autorOrDetalhe: "",
      text: "",
      mood: "Feliz",
      rating: "0",
      date: new Date().toISOString().slice(0, 10),
    });
    setSelectedImage(null);
  }

  function handleDelete(id) {
    setMemories(memories.filter((memory) => memory.id !== id));
    if (editingId === id) {
      handleCancelEdit();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const mood = moods.find((item) => item.label === formData.mood);
    const type = memoryTypes.find((item) => item.label === formData.type);

    if (editingId) {
      setMemories(
        memories.map((memory) =>
          memory.id === editingId
            ? {
                ...memory,
                ...formData,
                image: selectedImage,
                emoji: mood ? mood.emoji : "✨",
                typeEmoji: type ? type.emoji : "📌",
                rating: Number(formData.rating),
              }
            : memory
        )
      );
      setEditingId(null);
    } else {
      const newMemory = {
        id: Date.now(),
        ...formData,
        image: selectedImage,
        emoji: mood ? mood.emoji : "✨",
        typeEmoji: type ? type.emoji : "📌",
        rating: Number(formData.rating),
        isFavorite: false,
      };

      setMemories([newMemory, ...memories]);
    }

    setFormData({
      type: "Momento",
      tituloItem: "",
      autorOrDetalhe: "",
      text: "",
      mood: "Feliz",
      rating: "0",
      date: new Date().toISOString().slice(0, 10),
    });

    setSelectedImage(null);
  }

  function toggleFavorite(id) {
    setMemories(
      memories.map((memory) =>
        memory.id === id ? { ...memory, isFavorite: !memory.isFavorite } : memory
      )
    );
  }

  function getFieldLabels() {
    switch (formData.type) {
      case "Livro":
        return {
          titulo: "Nome do livro / Obra",
          detalhe: "Nome do autor",
          placeholderText: "O que você achou da leitura, do enredo e da escrita do autor?",
        };
      case "Cidade":
        return {
          titulo: "Nome da cidade",
          detalhe: "País / Região",
          placeholderText: "Como foi a experiência nessa cidade? O que mais marcou?",
        };
      case "País":
        return {
          titulo: "Nome do país",
          detalhe: "Capital ou região principal",
          placeholderText: "O que achou da cultura, dos lugares e da experiência geral neste país?",
        };
      case "Restaurante":
        return {
          titulo: "Nome do restaurante",
          detalhe: "Prato principal ou especialidade",
          placeholderText: "O que achou do atendimento, do ambiente e da comida do restaurante?",
        };
      case "Comida":
        return {
          titulo: "Nome da comida / prato",
          detalhe: "Onde comeu / Estabelecimento",
          placeholderText: "Descreva o sabor, a textura e o que achou desta comida.",
        };
      case "Lugar":
        return {
          titulo: "Nome do lugar",
          detalhe: "Localização / Endereço",
          placeholderText: "O que achou deste lugar e como foi a vivência lá?",
        };
      case "Música":
        return {
          titulo: "Nome da música / álbum",
          detalhe: "Artista / Banda",
          placeholderText: "O que você achou desta música, letra e produção?",
        };
      default:
        return {
          titulo: "Título do momento",
          detalhe: "Contexto ou resumo breve",
          placeholderText: "Escreva sobre esta memória e o que aconteceu...",
        };
    }
  }

  const labels = getFieldLabels();

  return (
    <main className="memorias-page">
      <header className="memorias-header">
        <div>
          <p className="memorias-eyebrow">Sua biblioteca pessoal</p>
          <h1>Memórias</h1>
          <p>Guarde lugares, cidades, livros, comidas, músicas e momentos importantes.</p>
        </div>
      </header>

      {/* BARRA DE ABAS DA PÁGINA DE MEMÓRIAS */}
      <div className="memorias-nav-tabs" style={{ display: "flex", gap: "10px", margin: "20px 0", flexWrap: "wrap" }}>
        <button
          type="button"
          className={`memorias-nav-tab-btn ${activeView === "lista" ? "active" : ""}`}
          onClick={() => setActiveView("lista")}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid var(--color-border, #273244)",
            background: activeView === "lista" ? "#7c3aed" : "rgba(255, 255, 255, 0.02)",
            color: activeView === "lista" ? "#ffffff" : "var(--color-text-secondary, #a1a1aa)",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
        >
          ✨ Memórias & Registros
        </button>

        <button
          type="button"
          className={`memorias-nav-tab-btn ${activeView === "biblioteca" ? "active" : ""}`}
          onClick={() => setActiveView("biblioteca")}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid var(--color-border, #273244)",
            background: activeView === "biblioteca" ? "#7c3aed" : "rgba(255, 255, 255, 0.02)",
            color: activeView === "biblioteca" ? "#ffffff" : "var(--color-text-secondary, #a1a1aa)",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
        >
          🏛️ Biblioteca de Livros
        </button>

        <button
          type="button"
          className={`memorias-nav-tab-btn ${activeView === "diario" ? "active" : ""}`}
          onClick={() => setActiveView("diario")}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid var(--color-border, #273244)",
            background: activeView === "diario" ? "#7c3aed" : "rgba(255, 255, 255, 0.02)",
            color: activeView === "diario" ? "#ffffff" : "var(--color-text-secondary, #a1a1aa)",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
        >
          📖 Diário & Reflexão
        </button>
      </div>

      {/* VISÃO 1: FORMULÁRIO DINÂMICO E LISTAGEM */}
      {activeView === "lista" && (
        <>
          <section className="memorias-form-section">
            <h2>{editingId ? "Editar registro" : "Novo registro na biblioteca"}</h2>
            <p>
              {editingId
                ? "Atualize as informações do seu registro."
                : "Escolha o tipo e preencha os detalhes para guardar na sua estante."}
            </p>

            <form className="memorias-form" onSubmit={handleSubmit}>
              <label>
                Tipo de registro
                <select name="type" value={formData.type} onChange={handleChange}>
                  {memoryTypes.map((type) => (
                    <option key={type.label} value={type.label}>
                      {type.emoji} {type.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="memorias-text-field">
                {labels.titulo}
                <input
                  type="text"
                  name="tituloItem"
                  placeholder={`Ex: ${formData.type === "Livro" ? "1984" : formData.type === "Cidade" ? "Rio de Janeiro" : "Digite aqui..."}`}
                  value={formData.tituloItem}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="memorias-text-field">
                {labels.detalhe}
                <input
                  type="text"
                  name="autorOrDetalhe"
                  placeholder="Ex: Informação adicional ou autor"
                  value={formData.autorOrDetalhe}
                  onChange={handleChange}
                />
              </label>

              <label className="memorias-text-field">
                Sua avaliação / O que achou?
                <textarea
                  name="text"
                  placeholder={labels.placeholderText}
                  value={formData.text}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Como você se sentiu?
                <select name="mood" value={formData.mood} onChange={handleChange}>
                  {moods.map((mood) => (
                    <option key={mood.label} value={mood.label}>
                      {mood.emoji} {mood.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Nota geral
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                >
                  {ratings.map((rating) => (
                    <option key={rating.value} value={rating.value}>
                      {rating.label}
                    </option>
                  ))}
                </select>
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

              <div className="memorias-file-group">
                <span className="memorias-field-label">Foto opcional</span>
                <label className="memorias-file-btn">
                  <span>
                    📷 {selectedImage ? "Foto anexada (Alterar)" : "Adicionar foto"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    hidden
                  />
                </label>
              </div>

              <div className="memorias-form-actions">
                {editingId && (
                  <button
                    type="button"
                    className="memorias-cancel-btn"
                    onClick={handleCancelEdit}
                  >
                    Cancelar
                  </button>
                )}
                <button type="submit">
                  {editingId ? "Salvar alterações" : "Salvar na biblioteca"}
                </button>
              </div>
            </form>
          </section>

          <section className="memorias-list-section">
            <div className="memorias-section-title">
              <div>
                <h2>Sua biblioteca</h2>
                <p>Momentos organizados para você revisar.</p>
              </div>
              <span>{visibleMemories.length} registradas</span>
            </div>

            <div className="memorias-filters">
              <button
                className={activeFilter === "Todos" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("Todos")}
              >
                Todos
              </button>

              <button
                className={activeFilter === "Favoritos" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("Favoritos")}
              >
                ⭐ Favoritos
              </button>

              {memoryTypes.map((type) => (
                <button
                  className={activeFilter === type.label ? "active" : ""}
                  key={type.label}
                  type="button"
                  onClick={() => setActiveFilter(type.label)}
                >
                  {type.emoji} {type.label}
                </button>
              ))}
            </div>

            {visibleMemories.length > 0 ? (
              <div className="memorias-list">
                {visibleMemories.map((memory) => (
                  <article className="memory-card" key={memory.id}>
                    <button
                      type="button"
                      className={`memory-card-favorite-btn ${
                        memory.isFavorite ? "active" : ""
                      }`}
                      onClick={() => toggleFavorite(memory.id)}
                      title={
                        memory.isFavorite
                          ? "Remover dos favoritos"
                          : "Favoritar memória"
                      }
                    >
                      {memory.isFavorite ? "⭐" : "☆"}
                    </button>

                    {memory.image && (
                      <img src={memory.image} alt="Registro da memória" />
                    )}

                    <div className="memory-card-content">
                      <div className="memory-card-meta">
                        <span>
                          {memory.typeEmoji} {memory.type}
                        </span>
                        <time>
                          {new Date(
                            `${memory.date}T00:00:00`
                          ).toLocaleDateString("pt-BR")}
                        </time>
                      </div>

                      {memory.tituloItem && <h3>{memory.tituloItem}</h3>}
                      {memory.autorOrDetalhe && (
                        <p style={{ fontSize: "0.85rem", opacity: 0.8, margin: "2px 0 6px 0" }}>
                          📌 <em>{memory.autorOrDetalhe}</em>
                        </p>
                      )}

                      <p>{memory.text}</p>

                      <small>
                        {memory.emoji} Você se sentiu {memory.mood.toLowerCase()}
                      </small>

                      {memory.rating > 0 && (
                        <strong className="memory-rating">
                          {formatRating(memory.rating)} · {memory.rating}/5
                        </strong>
                      )}

                      <div className="memory-card-actions">
                        <button
                          type="button"
                          className="memory-action-btn"
                          onClick={() => handleEdit(memory)}
                        >
                          ✏️ Editar
                        </button>

                        <button
                          type="button"
                          className="memory-action-btn delete"
                          onClick={() => handleDelete(memory.id)}
                        >
                          🗑️ Excluir
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="memorias-empty">
                <span>✨</span>
                <h3>Nenhuma memória encontrada</h3>
                <p>Registre ou escolha outro filtro para explorar sua biblioteca.</p>
              </div>
            )}
          </section>

          <section className="memorias-rating-guide">
            <h2>Guia de estrelas</h2>
            <p>Use as notas para registrar o quanto aquela experiência marcou você.</p>
            <div className="memorias-rating-guide-list">
              <div>
                <strong>½ estrela</strong>
                <span>Péssimo. Foi uma experiência que você não gostaria de repetir.</span>
              </div>
              <div>
                <strong>★ 1 estrela</strong>
                <span>Ruim. Não atendeu às expectativas e deixou uma impressão negativa.</span>
              </div>
              <div>
                <strong>★½ 1,5 estrelas</strong>
                <span>Abaixo do esperado. Teve algum ponto positivo, mas não compensou.</span>
              </div>
              <div>
                <strong>★★ 2 estrelas</strong>
                <span>Fraco. A experiência funcionou, mas teve problemas importantes.</span>
              </div>
              <div>
                <strong>★★½ 2,5 estrelas</strong>
                <span>Mediano. Não foi ruim, mas também não deixou vontade de repetir.</span>
              </div>
              <div>
                <strong>★★★ 3 estrelas</strong>
                <span>Bom. Foi uma experiência agradável e valeu a pena.</span>
              </div>
              <div>
                <strong>★★★½ 3,5 estrelas</strong>
                <span>Muito bom. Superou o esperado em alguns detalhes.</span>
              </div>
              <div>
                <strong>★★★★ 4 estrelas</strong>
                <span>Ótimo. Você gostou muito e recomendaria para outras pessoas.</span>
              </div>
              <div>
                <strong>★★★★½ 4,5 estrelas</strong>
                <span>Excelente. Quase perfeito e muito marcante para você.</span>
              </div>
              <div>
                <strong>★★★★★ 5 estrelas</strong>
                <span>Inesquecível. Uma das melhores experiências que você já viveu.</span>
              </div>
            </div>
          </section>
        </>
      )}

      {/* VISÃO 2: O COMPONENTE DE BIBLIOTECA DE LIVROS */}
      {activeView === "biblioteca" && (
        <BibliotecaLivros />
      )}

      {/* VISÃO 3: O COMPONENTE DE DIÁRIO */}
      {activeView === "diario" && (
        <DiarioTab />
      )}
    </main>
  );
}

export default Memorias;