import { useState } from "react";
import "./Perfil.css";
import { usePersistedState } from "../../hooks/usePersistedState";

// Missão 069 — Conquistas e Badges desbloqueadas (padrão inicial)
const defaultBadges = [
  { id: 1, title: "Primeiro Passo", description: "Criou o primeiro registro na plataforma.", icon: "🌱", unlocked: true },
  { id: 2, title: "Leitor Ávido", description: "Adicionou mais de 5 livros à biblioteca.", icon: "📚", unlocked: true },
  { id: 3, title: "Cronista Diário", description: "Escreveu reflexões por 3 dias seguidos.", icon: "✍️", unlocked: false },
  { id: 4, title: "Explorador do Mundo", description: "Registrou 3 cidades ou países diferentes.", icon: "🌍", unlocked: false },
  { id: 5, title: "Mestre da Estante", description: "Alcançou o nível 5 de atividade no aplicativo.", icon: "⭐", unlocked: false },
];

function Perfil() {
  // Missão 065 — Informações pessoais e dados de identificação (Persistido)
  const [userInfo, setUserInfo] = usePersistedState("@orbita:user-info", {
    name: "Alexandre",
    username: "@alexandre",
    bio: "Explorador de livros, lugares e momentos marcantes.",
    email: "alexandre@email.com",
  });

  // Missão 064 — Avatar personalizado e gerenciamento de imagem (Persistido)
  const [avatarUrl, setAvatarUrl] = usePersistedState("@orbita:user-avatar", null);

  // Missão 069 — Conquistas persistidas
  const [badges] = usePersistedState("@orbita:user-badges", defaultBadges);

  // Estado para controle de edição do perfil (mantido local)
  const [isEditing, setIsEditing] = useState(false);
  const [tempInfo, setTempInfo] = useState(userInfo);

  // Missão 066 — Nível do usuário e progressão (Ex: Nível 3, 340 XP / 500 XP)
  const userLevel = 3;
  const currentXP = 340;
  const nextLevelXP = 500;
  const xpPercentage = Math.round((currentXP / nextLevelXP) * 100);

  // Missão 067 — Estatísticas gerais (número total de registros em todos os módulos)
  const stats = {
    totalMemories: 14,
    totalBooks: 6,
    totalJournalEntries: 9,
    totalPlaces: 4,
  };

  // Missão 068 — Categorias favoritas (análise do que o usuário mais consome/registra)
  const favoriteCategories = [
    { name: "Livros", count: 6, percentage: 42, emoji: "📚" },
    { name: "Momentos", count: 5, percentage: 35, emoji: "✨" },
    { name: "Cidades", count: 3, percentage: 23, emoji: "🏙️" },
  ];

  function handleAvatarChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    setAvatarUrl(URL.createObjectURL(file));
  }

  function handleSaveProfile(event) {
    event.preventDefault();
    setUserInfo(tempInfo);
    setIsEditing(false);
  }

  function handleStartEditing() {
    setTempInfo(userInfo);
    setIsEditing(true);
  }

  return (
    <main className="perfil-page">
      <header className="perfil-header">
        <div>
          <p className="perfil-eyebrow">Sua jornada no app</p>
          <h1>Meu Perfil</h1>
          <p>Gerencie suas informações, acompanhe sua evolução e veja suas conquistas.</p>
        </div>
      </header>

      {/* SEÇÃO PRINCIPAL DE IDENTIDADE E AVATAR */}
      <section className="perfil-card main-profile-card">
        <div className="perfil-avatar-wrapper">
          <div className="perfil-avatar">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar do usuário" />
            ) : (
              <span>👤</span>
            )}
          </div>
          <label className="perfil-avatar-btn" title="Alterar foto de perfil">
            📷 Alterar foto
            <input type="file" accept="image/*" onChange={handleAvatarChange} hidden />
          </label>
        </div>

        <div className="perfil-info-area">
          {!isEditing ? (
            <div className="perfil-details">
              <div className="perfil-name-row">
                <h2>{userInfo.name}</h2>
                <span className="perfil-username">{userInfo.username}</span>
              </div>
              <p className="perfil-bio">{userInfo.bio}</p>
              <span className="perfil-email">📧 {userInfo.email}</span>

              <div className="perfil-actions">
                <button type="button" onClick={handleStartEditing} className="perfil-edit-btn">
                  ✏️ Editar Perfil
                </button>
              </div>
            </div>
          ) : (
            <form className="perfil-edit-form" onSubmit={handleSaveProfile}>
              <h3>Editar Informações Pessoais</h3>
              <label>
                Nome
                <input
                  type="text"
                  value={tempInfo.name}
                  onChange={(e) => setTempInfo({ ...tempInfo, name: e.target.value })}
                  required
                />
              </label>
              <label>
                Nome de usuário (@)
                <input
                  type="text"
                  value={tempInfo.username}
                  onChange={(e) => setTempInfo({ ...tempInfo, username: e.target.value })}
                  required
                />
              </label>
              <label>
                Biografia
                <textarea
                  value={tempInfo.bio}
                  onChange={(e) => setTempInfo({ ...tempInfo, bio: e.target.value })}
                  rows="2"
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  value={tempInfo.email}
                  onChange={(e) => setTempInfo({ ...tempInfo, email: e.target.value })}
                  required
                />
              </label>
              <div className="perfil-edit-actions">
                <button type="button" onClick={() => setIsEditing(false)} className="perfil-cancel-btn">
                  Cancelar
                </button>
                <button type="submit" className="perfil-save-btn">
                  Salvar Alterações
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* NÍVEL E PROGRESSÃO */}
      <section className="perfil-card level-card">
        <div className="level-header">
          <div>
            <span className="level-badge">Nível {userLevel}</span>
            <h2>Progresso de Atividade</h2>
          </div>
          <span className="level-xp-text">{currentXP} / {nextLevelXP} XP</span>
        </div>
        <div className="level-progress-bar-container">
          <div className="level-progress-fill" style={{ width: `${xpPercentage}%` }}></div>
        </div>
        <p className="level-footer-tip">Continue registrando memórias e livros para subir de nível e desbloquear novas insígnias!</p>
      </section>

      {/* ESTATÍSTICAS GERAIS */}
      <section className="perfil-section">
        <h2>Estatísticas Gerais</h2>
        <div className="perfil-stats-grid">
          <div className="stat-card">
            <span className="stat-icon">✨</span>
            <span className="stat-value">{stats.totalMemories}</span>
            <span className="stat-label">Memórias Totais</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <span className="stat-value">{stats.totalBooks}</span>
            <span className="stat-label">Livros na Biblioteca</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📖</span>
            <span className="stat-value">{stats.totalJournalEntries}</span>
            <span className="stat-label">Entradas no Diário</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🏙️</span>
            <span className="stat-value">{stats.totalPlaces}</span>
            <span className="stat-label">Lugares & Cidades</span>
          </div>
        </div>
      </section>

      {/* CATEGORIAS FAVORITAS */}
      <section className="perfil-section">
        <h2>Categorias Mais Consumidas</h2>
        <div className="perfil-categories-list">
          {favoriteCategories.map((cat) => (
            <div className="category-progress-item" key={cat.name}>
              <div className="category-info-row">
                <span>{cat.emoji} {cat.name}</span>
                <span>{cat.count} registros ({cat.percentage}%)</span>
              </div>
              <div className="category-bar-bg">
                <div className="category-bar-fill" style={{ width: `${cat.percentage}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONQUISTAS E BADGES */}
      <section className="perfil-section">
        <h2>Conquistas & Marcos</h2>
        <div className="perfil-badges-grid">
          {badges.map((badge) => (
            <div className={`badge-card ${badge.unlocked ? "unlocked" : "locked"}`} key={badge.id}>
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-info">
                <h4>{badge.title}</h4>
                <p>{badge.description}</p>
                <span className="badge-status">
                  {badge.unlocked ? "✅ Desbloqueada" : "🔒 Bloqueada"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Perfil;