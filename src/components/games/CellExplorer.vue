<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🧫</span>
      <h2>La célula</h2>
      <p>Conoce las partes de la célula eucariota y demuestra lo aprendido</p>
    </div>

    <div class="module-tabs">
      <button :class="['tab-btn', { active: activeTab === 'read' }]" @click="activeTab = 'read'">📖 Leer</button>
      <button :class="['tab-btn', { active: activeTab === 'play' }]" @click="activeTab = 'play'">🎮 Jugar</button>
    </div>

    <div v-if="activeTab === 'read'" class="reading-section">
      <div class="reading-card intro-card">
        <p>{{ reading.introduction }}</p>
      </div>

      <div class="cell-diagram-layout">
        <div class="diagram-column">
          <img src="/celula.jpg" alt="Diagrama de célula eucariota" class="cell-diagram" />
          <p class="diagram-caption">Diagrama de una célula animal con sus organelos</p>
        </div>
        <div class="parts-column">
          <div
            v-for="part in cellPartsData"
            :key="part.id"
            class="part-mini-card"
            @click="expandedPart = expandedPart === part.id ? null : part.id"
          >
            <div class="part-mini-header">
              <span class="part-mini-emoji">{{ part.emoji }}</span>
              <span class="part-mini-name">{{ part.name }}</span>
              <span class="expand-icon">{{ expandedPart === part.id ? '−' : '+' }}</span>
            </div>
            <div v-if="expandedPart === part.id" class="part-mini-desc">
              <p>{{ part.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <div
        v-for="(section, i) in reading.sections"
        :key="i"
        class="reading-card"
        :class="{ expanded: expandedSection === i }"
        @click="expandedSection = expandedSection === i ? null : i"
      >
        <div class="section-header">
          <span class="section-number">{{ i + 1 }}</span>
          <h3>{{ section.title }}</h3>
          <span class="toggle-icon">{{ expandedSection === i ? '▾' : '▸' }}</span>
        </div>
        <div v-if="expandedSection === i" class="section-body">
          <p>{{ section.text }}</p>
        </div>
      </div>

      <div class="reading-card conclusion-card">
        <h3>💡 En resumen</h3>
        <p>{{ reading.conclusion }}</p>
      </div>
    </div>

    <div v-if="activeTab === 'play'" class="play-section">
      <div class="game-status">
        <div class="status-item">
          <span class="status-label">Emparejadas</span>
          <span class="status-value">{{ matchedCount }} / {{ cellPartsData.length }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Errores</span>
          <span class="status-value">{{ errors }}</span>
        </div>
        <div class="status-stars">
          <span v-for="i in 3" :key="i" class="star" :class="{ filled: i <= earnedStars }">★</span>
        </div>
      </div>

      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>

      <div class="match-game">
        <div class="column">
          <h4>📝 Descripciones</h4>
          <button
            v-for="part in cellPartsData"
            :key="'desc-' + part.id"
            class="match-card description"
            :class="{
              selected: selectedDescription === part.id,
              matched: matches[part.id],
              'feedback-correct': feedbackDesc === part.id && feedbackType === 'correct',
              'feedback-wrong': feedbackDesc === part.id && feedbackType === 'incorrect'
            }"
            :disabled="!!matches[part.id]"
            @click="selectDescription(part.id)"
          >
            <span>{{ part.description }}</span>
            <span v-if="matches[part.id]" class="check-badge">✓</span>
          </button>
        </div>

        <div class="column">
          <h4>🧬 Estructuras</h4>
          <button
            v-for="(name, idx) in shuffledNames"
            :key="'name-' + idx"
            class="match-card name"
            :class="{
              selected: selectedName === idx,
              matched: isNameMatched(idx),
              'feedback-correct': feedbackName === idx && feedbackType === 'correct',
              'feedback-wrong': feedbackName === idx && feedbackType === 'incorrect'
            }"
            :disabled="isNameMatched(idx)"
            @click="selectName(idx)"
          >
            <span class="name-emoji">{{ name.emoji }}</span>
            <span class="name-label">{{ name.label }}</span>
            <span v-if="isNameMatched(idx)" class="check-badge">✓</span>
          </button>
        </div>
      </div>

      <transition name="fade">
        <div v-if="feedbackMessage" class="feedback" :class="feedbackType">
          <div class="feedback-icon">{{ feedbackType === 'correct' ? '✅' : '❌' }}</div>
          <div class="feedback-text">
            <strong>{{ feedbackType === 'correct' ? '¡Correcto!' : 'Incorrecto' }}</strong>
            <span>{{ feedbackMessage }}</span>
          </div>
        </div>
      </transition>

      <div v-if="allMatched && !showCelebration" class="feedback success">
        <div class="feedback-icon">🎉</div>
        <div class="feedback-text">
          <strong>¡Has emparejado todas las estructuras!</strong>
          <span>Conoces muy bien las partes de la célula eucariota.</span>
        </div>
      </div>

      <div v-if="showCelebration" class="celebration-overlay" @click="showCelebration = false">
        <div class="celebration-content">
          <div class="celebration-emoji">🏆</div>
          <h3>¡Módulo Completado!</h3>
          <div class="celebration-stars">
            <span v-for="i in 3" :key="i" class="star big" :class="{ filled: i <= earnedStars }">★</span>
          </div>
          <p>{{ celebrationMessage }}</p>
          <button class="btn btn-success" @click.stop="$emit('complete')">Continuar</button>
        </div>
      </div>

      <div class="actions">
        <button class="btn btn-secondary" @click="resetGame">🔄 Reiniciar</button>
        <button v-if="allMatched && !showCelebration" class="btn btn-success" @click="showCelebration = true">
          Completar módulo
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { cellParts, cellReading } from '../../data/modules'

export default {
  name: 'CellExplorer',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: null,
      expandedPart: null,
      reading: cellReading,
      cellPartsData: cellParts,
      matches: {},
      selectedDescription: null,
      selectedName: null,
      feedbackMessage: null,
      feedbackType: null,
      feedbackDesc: null,
      feedbackName: null,
      errors: 0,
      shuffledNames: [],
      showCelebration: false
    }
  },
  computed: {
    matchedCount() {
      return Object.keys(this.matches).length
    },
    allMatched() {
      return this.matchedCount === this.cellPartsData.length
    },
    progressPercent() {
      return (this.matchedCount / this.cellPartsData.length) * 100
    },
    earnedStars() {
      if (!this.allMatched) return 0
      if (this.errors === 0) return 3
      if (this.errors <= 3) return 2
      return 1
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Perfecto! Sin errores. Eres un experto en las partes de la célula.'
      if (this.earnedStars === 2) return '¡Muy bien! Solo tuviste algunos errores. Sigue practicando.'
      return '¡Buen trabajo! Repasa los organelos y vuelve a intentarlo para mejorar.'
    }
  },
  created() {
    this.shuffleNames()
  },
  methods: {
    shuffleNames() {
      this.shuffledNames = this.cellPartsData
        .map(part => ({ label: part.name, partId: part.id, emoji: part.emoji }))
        .sort(() => Math.random() - 0.5)
    },
    selectDescription(id) {
      if (this.matches[id] || this.selectedName === null && this.selectedDescription !== null) return
      if (this.matches[id]) return
      this.selectedDescription = id
      this.clearFeedback()
      this.tryMatch()
    },
    selectName(idx) {
      if (this.isNameMatched(idx) || this.selectedDescription === null && this.selectedName !== null) return
      if (this.isNameMatched(idx)) return
      this.selectedName = idx
      this.clearFeedback()
      this.tryMatch()
    },
    tryMatch() {
      if (this.selectedDescription === null || this.selectedName === null) return

      const chosen = this.shuffledNames[this.selectedName]
      if (chosen.partId === this.selectedDescription) {
        this.matches[this.selectedDescription] = this.selectedName
        this.feedbackType = 'correct'
        this.feedbackMessage = `${chosen.label} es la estructura correcta.`
        this.feedbackDesc = this.selectedDescription
        this.feedbackName = this.selectedName
        this.selectedDescription = null
        this.selectedName = null
        setTimeout(() => {
          this.feedbackDesc = null
          this.feedbackName = null
          this.feedbackMessage = null
          if (this.allMatched) {
            setTimeout(() => {
              this.showCelebration = true
            }, 600)
          }
        }, 1000)
      } else {
        this.errors++
        this.feedbackType = 'incorrect'
        this.feedbackDesc = this.selectedDescription
        this.feedbackName = this.selectedName
        this.feedbackMessage = `"${chosen.label}" no corresponde a esa descripción. Sigue intentando.`
        setTimeout(() => {
          this.selectedDescription = null
          this.selectedName = null
          this.feedbackDesc = null
          this.feedbackName = null
          this.feedbackMessage = null
        }, 1200)
      }
    },
    isNameMatched(idx) {
      return Object.values(this.matches).includes(idx)
    },
    clearFeedback() {
      this.feedbackMessage = null
      this.feedbackType = null
    },
    resetGame() {
      this.matches = {}
      this.selectedDescription = null
      this.selectedName = null
      this.errors = 0
      this.showCelebration = false
      this.clearFeedback()
      this.shuffleNames()
    }
  }
}
</script>

<style scoped>
.module-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 28px;
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 4px;
  border: 1px solid var(--border-light);
}

.tab-btn {
  flex: 1;
  padding: 12px 20px;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.3s var(--ease-smooth);
}

.tab-btn.active {
  background: var(--primary);
  color: #fff;
  box-shadow: var(--shadow-sm);
}

.tab-btn:hover:not(.active) {
  color: var(--text);
  background: var(--bg-subtle);
}

/* ========== READING SECTION ========== */

.reading-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.reading-card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  padding: 20px 24px;
  cursor: pointer;
  transition: all 0.3s var(--ease-smooth);
  box-shadow: var(--shadow-sm);
}

.reading-card:hover {
  border-color: var(--primary-light);
  box-shadow: var(--shadow);
}

.reading-card.intro-card {
  border-left: 4px solid var(--gold);
  cursor: default;
}

.reading-card.intro-card p {
  color: var(--text-muted);
  line-height: 1.8;
  font-size: 0.95rem;
}

.reading-card.conclusion-card {
  border-left: 4px solid var(--teal);
  cursor: default;
  background: linear-gradient(135deg, var(--bg-card), var(--primary-50));
}

.reading-card.conclusion-card h3 {
  color: var(--teal);
  font-family: var(--font-display);
  font-size: 1.1rem;
  margin-bottom: 10px;
}

.reading-card.conclusion-card p {
  color: var(--text);
  line-height: 1.8;
  font-size: 0.95rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
}

.section-number {
  background: var(--primary);
  color: #fff;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.section-header h3 {
  flex: 1;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
}

.toggle-icon {
  color: var(--text-muted);
  font-size: 1rem;
  transition: transform 0.3s var(--ease-smooth);
}

.section-body {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border-light);
  animation: fadeIn 0.3s var(--ease-smooth);
}

.section-body p {
  color: var(--text-muted);
  line-height: 1.8;
  font-size: 0.92rem;
}

/* ========== CELL DIAGRAM LAYOUT ========== */

.cell-diagram-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  align-items: start;
}

.diagram-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  position: sticky;
  top: 20px;
}

.cell-diagram {
  width: 100%;
  border-radius: var(--radius);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow);
  background: var(--bg-subtle);
}

.diagram-caption {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-style: italic;
  text-align: center;
}

.parts-column {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 600px;
  overflow-y: auto;
  padding-right: 6px;
}

.part-mini-card {
  background: var(--bg-subtle);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  cursor: pointer;
  transition: all 0.25s var(--ease-smooth);
}

.part-mini-card:hover {
  border-color: var(--teal);
  background: var(--bg-card-hover);
}

.part-mini-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.part-mini-emoji {
  font-size: 1rem;
  flex-shrink: 0;
}

.part-mini-name {
  flex: 1;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text);
}

.expand-icon {
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 700;
}

.part-mini-desc {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--border-light);
  animation: fadeIn 0.25s var(--ease-smooth);
}

.part-mini-desc p {
  color: var(--text-muted);
  font-size: 0.83rem;
  line-height: 1.6;
}

/* ========== PLAY SECTION ========== */

.play-section {
  animation: fadeUp 0.4s var(--ease-smooth);
}

.game-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-bottom: 16px;
  padding: 14px 20px;
  background: var(--bg-card);
  border-radius: var(--radius);
  border: 1px solid var(--border-light);
  flex-wrap: wrap;
}

.status-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.status-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.status-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
}

.status-stars {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 1.4rem;
  color: var(--border);
  transition: color 0.3s var(--ease-smooth), transform 0.3s var(--ease-spring);
}

.star.filled {
  color: var(--gold);
}

.star.big {
  font-size: 2.4rem;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: var(--bg-subtle);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 20px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--teal), var(--gold));
  border-radius: 4px;
  transition: width 0.5s var(--ease-smooth);
}

.match-game {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.column h4 {
  text-align: center;
  margin-bottom: 12px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

.match-card {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 8px;
  font-size: 0.82rem;
  line-height: 1.5;
  border: 1.5px solid var(--border-light);
  transition: all 0.25s var(--ease-smooth);
  cursor: pointer;
  position: relative;
}

.match-card.description {
  background: var(--bg-subtle);
  color: var(--text);
}

.match-card.description:hover:not(:disabled) {
  border-color: var(--primary-light);
  background: var(--bg-card-hover);
  transform: translateX(4px);
}

.match-card.name {
  background: var(--bg-card);
  color: var(--text);
  font-weight: 500;
}

.match-card.name:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--bg-card-hover);
  transform: translateX(-4px);
}

.name-emoji {
  flex-shrink: 0;
  font-size: 1rem;
}

.name-label {
  flex: 1;
}

.check-badge {
  margin-left: auto;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--success);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 700;
  flex-shrink: 0;
}

.match-card.selected {
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 2px rgba(76, 196, 191, 0.2);
}

.match-card.matched {
  opacity: 0.45;
  border-color: var(--success) !important;
  background: var(--success-bg) !important;
  cursor: default;
  transform: none !important;
}

.match-card.feedback-correct {
  border-color: var(--success) !important;
  background: var(--success-bg) !important;
  animation: pop 0.3s var(--ease-spring);
}

.match-card.feedback-wrong {
  border-color: var(--error) !important;
  background: var(--error-bg) !important;
  animation: shake 0.4s ease;
}

.feedback {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  margin-top: 12px;
  margin-bottom: 0;
}

.feedback-icon {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.feedback-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feedback-text strong {
  font-size: 0.95rem;
}

.feedback-text span {
  font-size: 0.85rem;
  opacity: 0.9;
}

/* ========== CELEBRATION ========== */

.celebration-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  animation: fadeIn 0.3s var(--ease-smooth);
}

.celebration-content {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 40px 36px;
  text-align: center;
  max-width: 400px;
  width: 90%;
  box-shadow: var(--shadow-lg), 0 0 60px rgba(214, 175, 43, 0.15);
  animation: popIn 0.4s var(--ease-spring);
}

.celebration-emoji {
  font-size: 3.5rem;
  margin-bottom: 12px;
}

.celebration-content h3 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--gold);
  margin-bottom: 12px;
}

.celebration-stars {
  margin: 12px 0;
}

.celebration-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 20px;
  line-height: 1.6;
}

@keyframes popIn {
  0% { transform: scale(0.7); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes pop {
  0% { transform: scale(0.95); }
  50% { transform: scale(1.03); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-5px); }
  40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(3px); }
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
  flex-wrap: wrap;
}

/* ========== TRANSITIONS ========== */

.fade-enter-active {
  animation: fadeIn 0.3s var(--ease-smooth);
}

.fade-leave-active {
  animation: fadeIn 0.2s var(--ease-smooth) reverse;
}

@media (max-width: 768px) {
  .cell-diagram-layout {
    grid-template-columns: 1fr;
  }

  .diagram-column {
    position: static;
  }

  .parts-column {
    max-height: none;
  }

  .match-game {
    grid-template-columns: 1fr;
  }

  .reading-card {
    padding: 16px;
  }

  .game-status {
    gap: 14px;
  }
}
</style>
