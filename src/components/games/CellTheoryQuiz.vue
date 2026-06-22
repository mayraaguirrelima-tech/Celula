<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">📚</span>
      <h2>Teoría celular</h2>
      <p>Descubre los principios fundamentales que definen la vida</p>
    </div>

    <div class="module-tabs">
      <button :class="['tab-btn', { active: activeTab === 'read' }]" @click="activeTab = 'read'">📖 Leer</button>
      <button :class="['tab-btn', { active: activeTab === 'play' }]" @click="activeTab = 'play'">🎮 Jugar</button>
    </div>

    <div v-if="activeTab === 'read'" class="reading-section">
      <div class="reading-card intro-card">
        <p>{{ reading.introduction }}</p>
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
        <h3>💡 Los 3 postulados clave</h3>
        <p>{{ reading.conclusion }}</p>
      </div>
    </div>

    <div v-if="activeTab === 'play'" class="play-section">
      <div class="game-status">
        <div class="status-item">
          <span class="status-label">Postulados</span>
          <span class="status-value">{{ matchedCount }} / {{ items.length }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Errores</span>
          <span class="status-value">{{ errors }}</span>
        </div>
        <div class="status-stars">
          <span v-for="i in 3" :key="i" class="star" :class="{ filled: i <= earnedStars }">★</span>
        </div>
      </div>

      <div class="match-game">
        <div class="column">
          <h4>📜 Postulados</h4>
          <button
            v-for="item in items"
            :key="item.id"
            class="match-card postulate"
            :class="{
              selected: selectedPostulate === item.id,
              matched: matches[item.id],
              pulse: item.id === hintId
            }"
            :disabled="!!matches[item.id]"
            @click="selectPostulate(item.id)"
          >
            <span class="card-icon">{{ postulateIcons[item.id] }}</span>
            <span>{{ item.postulate }}</span>
            <span v-if="matches[item.id]" class="check-mark">✓</span>
          </button>
        </div>

        <div class="column">
          <h4>🔎 Ejemplos</h4>
          <button
            v-for="(example, idx) in shuffledExamples"
            :key="idx"
            class="match-card example"
            :class="{
              selected: selectedExample === idx,
              matched: isExampleMatched(idx),
              correct: feedbackExample === idx && feedbackResult === 'correct',
              incorrect: feedbackExample === idx && feedbackResult === 'incorrect'
            }"
            :disabled="isExampleMatched(idx)"
            @click="selectExample(idx)"
          >
            <span>{{ example.text }}</span>
            <span v-if="isExampleMatched(idx)" class="check-mark">✓</span>
          </button>
        </div>
      </div>

      <div v-if="feedbackMessage" class="feedback" :class="feedbackResult">
        <div class="feedback-icon">{{ feedbackResult === 'correct' ? '✅' : '❌' }}</div>
        <div class="feedback-text">
          <strong>{{ feedbackResult === 'correct' ? '¡Correcto!' : 'Incorrecto' }}</strong>
          <span>{{ feedbackMessage }}</span>
        </div>
      </div>

      <div v-if="allMatched && !showCelebration" class="feedback success">
        <div class="feedback-icon">🎉</div>
        <div class="feedback-text">
          <strong>¡Has completado la teoría celular!</strong>
          <span>Has emparejado correctamente todos los postulados con sus ejemplos.</span>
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
import { cellTheoryItems, cellTheoryReading } from '../../data/modules'

export default {
  name: 'CellTheoryQuiz',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: 0,
      reading: cellTheoryReading,
      postulateIcons: { post1: '🌿', post2: '⚙️', post3: '🔄' },
      items: cellTheoryItems,
      matches: {},
      selectedPostulate: null,
      selectedExample: null,
      feedbackMessage: null,
      feedbackResult: null,
      feedbackExample: null,
      errors: 0,
      shuffledExamples: [],
      hintId: null,
      showCelebration: false
    }
  },
  computed: {
    matchedCount() {
      return Object.keys(this.matches).length
    },
    allMatched() {
      return this.matchedCount === this.items.length
    },
    earnedStars() {
      if (!this.allMatched) return 0
      if (this.errors === 0) return 3
      if (this.errors <= 2) return 2
      return 1
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Perfecto! Sin errores. Dominas la teoría celular a la perfección.'
      if (this.earnedStars === 2) return '¡Muy bien! Solo tuviste algunos errores. Sigue practicando.'
      return '¡Buen trabajo! Intenta de nuevo para mejorar tu puntuación.'
    }
  },
  created() {
    this.shuffledExamples = this.items
      .map((item, idx) => ({ text: item.match, postulateId: item.id, idx }))
      .sort(() => Math.random() - 0.5)
  },
  methods: {
    selectPostulate(id) {
      if (this.matches[id]) return
      this.selectedPostulate = id
      this.hintId = null
      this.clearFeedback()
      this.tryMatch()
    },
    selectExample(idx) {
      if (this.isExampleMatched(idx)) return
      this.selectedExample = idx
      this.clearFeedback()
      this.tryMatch()
    },
    tryMatch() {
      if (this.selectedPostulate === null || this.selectedExample === null) return

      const example = this.shuffledExamples[this.selectedExample]
      if (example.postulateId === this.selectedPostulate) {
        this.matches[this.selectedPostulate] = this.selectedExample
        this.feedbackResult = 'correct'
        this.feedbackMessage = `${this.selectedPostulate === 'post1' ? 'Todos los seres vivos, desde una bacteria hasta una ballena, estamos formados por células.' : this.selectedPostulate === 'post2' ? 'Cada célula es como una pequeña fábrica que realiza todas las funciones vitales.' : 'Las células se dividen para crear nuevas células, asegurando la continuidad de la vida.'}`
        this.feedbackExample = this.selectedExample
        this.selectedPostulate = null
        this.selectedExample = null
        setTimeout(() => {
          this.feedbackExample = null
          if (this.allMatched) {
            setTimeout(() => {
              this.showCelebration = true
            }, 600)
          }
        }, 1200)
      } else {
        this.errors++
        this.feedbackResult = 'incorrect'
        this.feedbackMessage = 'Este ejemplo no corresponde a ese postulado. Sigue intentando.'
        setTimeout(() => {
          this.selectedPostulate = null
          this.selectedExample = null
          this.clearFeedback()
        }, 1000)
      }
    },
    clearFeedback() {
      this.feedbackMessage = null
      this.feedbackResult = null
    },
    isExampleMatched(idx) {
      return Object.values(this.matches).includes(idx)
    },
    resetGame() {
      this.matches = {}
      this.selectedPostulate = null
      this.selectedExample = null
      this.errors = 0
      this.showCelebration = false
      this.clearFeedback()
      this.shuffledExamples = this.items
        .map((item, idx) => ({ text: item.match, postulateId: item.id, idx }))
        .sort(() => Math.random() - 0.5)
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

/* ========== PLAY SECTION ========== */

.play-section {
  animation: fadeUp 0.4s var(--ease-smooth);
}

.game-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-bottom: 24px;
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

.match-game {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.column h4 {
  text-align: center;
  margin-bottom: 14px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-muted);
}

.match-card {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: left;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
  font-size: 0.88rem;
  line-height: 1.5;
  border: 1.5px solid var(--border-light);
  transition: all 0.25s var(--ease-smooth);
}

.match-card.postulate {
  background: var(--bg-subtle);
  color: var(--text);
}

.match-card.postulate:hover:not(:disabled) {
  border-color: var(--primary-light);
  background: var(--bg-card-hover);
  transform: translateX(4px);
}

.match-card.example {
  background: var(--bg-card);
  color: var(--text);
}

.match-card.example:hover:not(:disabled) {
  border-color: var(--teal);
  background: var(--bg-card-hover);
  transform: translateX(-4px);
}

.match-card.selected {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(76, 196, 191, 0.2);
}

.match-card.matched {
  opacity: 0.5;
  border-color: var(--success);
  background: var(--success-bg);
}

.match-card.correct {
  border-color: var(--success) !important;
  background: var(--success-bg) !important;
  animation: pulse 0.4s ease;
}

.match-card.incorrect {
  border-color: var(--error) !important;
  background: var(--error-bg) !important;
  animation: shake 0.4s ease;
}

.card-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
}

.check-mark {
  margin-left: auto;
  color: var(--success);
  font-weight: 700;
  font-size: 1.1rem;
}

.feedback {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  margin-top: 16px;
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

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
  flex-wrap: wrap;
}

@media (max-width: 600px) {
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
