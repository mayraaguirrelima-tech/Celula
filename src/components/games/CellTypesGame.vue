<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🔬</span>
      <h2>Tipos de células</h2>
      <p>Descubre las diferencias entre células procariotas y eucariotas</p>
    </div>

    <div class="module-tabs">
      <button :class="['tab-btn', { active: activeTab === 'read' }]" @click="activeTab = 'read'">📖 Leer</button>
      <button :class="['tab-btn', { active: activeTab === 'play' }]" @click="activeTab = 'play'">🎮 Jugar</button>
    </div>

    <div v-if="activeTab === 'read'" class="reading-section">
      <div class="reading-card intro-card">
        <p>{{ reading.introduction }}</p>
      </div>

      <div class="cell-types-grid">
        <div class="cell-type-card procariota">
          <h3>{{ reading.procariota.title }}</h3>
          <div class="cell-image-wrapper">
            <img src="/procariota.jpg" alt="Célula procariota" class="cell-image" />
          </div>
          <p>{{ reading.procariota.text }}</p>
          <ul class="feature-list">
            <li v-for="(f, i) in reading.procariota.features" :key="i">{{ f }}</li>
          </ul>
        </div>

        <div class="cell-type-card eucariota">
          <h3>{{ reading.eucariota.title }}</h3>
          <div class="cell-image-wrapper">
            <img src="/celula.jpg" alt="Célula eucariota" class="cell-image" />
          </div>
          <p>{{ reading.eucariota.text }}</p>
          <ul class="feature-list">
            <li v-for="(f, i) in reading.eucariota.features" :key="i">{{ f }}</li>
          </ul>
        </div>
      </div>

      <div class="reading-card conclusion-card">
        <h3>📊 Comparativa rápida</h3>
        <div class="comparison-table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th>🦠 Procariota</th>
                <th>🧫 Eucariota</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in reading.comparison" :key="i">
                <td class="feature-name">{{ row.feature }}</td>
                <td>{{ row.procariota }}</td>
                <td>{{ row.eucariota }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'play'" class="play-section">
      <div class="game-status">
        <div class="status-item">
          <span class="status-label">Clasificadas</span>
          <span class="status-value">{{ correctCount }} / {{ features.length }}</span>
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

      <transition name="card-flip" mode="out-in">
        <div v-if="currentFeature && !showCelebration" :key="currentFeature.id" class="feature-card">
          <div class="feature-icon">{{ currentFeature.type === 'procariota' ? '🦠' : '🧫' }}</div>
          <p class="feature-text">{{ currentFeature.text }}</p>
          <div class="type-buttons">
            <button class="btn-type procariota" @click="classify('procariota')">
              <span class="btn-icon">🦠</span>
              <span>Procariota</span>
            </button>
            <button class="btn-type eucariota" @click="classify('eucariota')">
              <span class="btn-icon">🧫</span>
              <span>Eucariota</span>
            </button>
          </div>
          <div class="feature-count">Característica {{ correctCount + errors + 1 }} de {{ features.length }}</div>
        </div>
      </transition>

      <transition name="fade">
        <div v-if="lastFeedback" class="feedback" :class="lastFeedback.correct ? 'success' : 'error'">
          <div class="feedback-icon">{{ lastFeedback.correct ? '✅' : '❌' }}</div>
          <div class="feedback-text">
            <strong>{{ lastFeedback.correct ? '¡Correcto!' : 'Incorrecto' }}</strong>
            <span>{{ lastFeedback.message }}</span>
          </div>
        </div>
      </transition>

      <div v-if="!currentFeature && correctCount === features.length && !showCelebration" class="feedback success">
        <div class="feedback-icon">🎉</div>
        <div class="feedback-text">
          <strong>¡Clasificaste todas!</strong>
          <span>Conoces bien la diferencia entre células procariotas y eucariotas.</span>
        </div>
        <button class="btn btn-success" @click="showCelebration = true">Completar módulo</button>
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
      </div>
    </div>
  </div>
</template>

<script>
import { cellFeatures, cellTypesReading } from '../../data/modules'

export default {
  name: 'CellTypesGame',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      reading: cellTypesReading,
      queue: [...cellFeatures].sort(() => Math.random() - 0.5),
      correctCount: 0,
      errors: 0,
      lastFeedback: null,
      showCelebration: false
    }
  },
  computed: {
    features() {
      return cellFeatures
    },
    currentFeature() {
      return this.queue[0] || null
    },
    progressPercent() {
      return (this.correctCount / this.features.length) * 100
    },
    earnedStars() {
      if (this.correctCount < this.features.length) return 0
      if (this.errors === 0) return 3
      if (this.errors <= 2) return 2
      return 1
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Perfecto! Clasificaste todo sin errores. Eres un experto en tipos celulares.'
      if (this.earnedStars === 2) return '¡Muy bien! Solo tuviste algunos errores. Sigue practicando.'
      return '¡Buen trabajo! Intenta de nuevo para mejorar tu puntuación.'
    },
  },
  methods: {
    classify(type) {
      if (!this.currentFeature) return
      const feature = this.currentFeature
      const correct = feature.type === type

      if (correct) {
        this.correctCount++
        this.lastFeedback = { correct: true, message: `"${feature.text}" es una característica de célula ${feature.type === 'procariota' ? 'procariota' : 'eucariota'}.` }
        this.queue.shift()
      } else {
        this.errors++
        this.lastFeedback = {
          correct: false,
          message: `"${feature.text}" es característica de célula ${feature.type === 'procariota' ? 'procariota' : 'eucariota'}, no de ${type}.`
        }
      }

      setTimeout(() => {
        if (this.queue.length === 0) {
          this.lastFeedback = null
        }
      }, 2000)
    },
    resetGame() {
      this.queue = [...cellFeatures].sort(() => Math.random() - 0.5)
      this.correctCount = 0
      this.errors = 0
      this.lastFeedback = null
      this.showCelebration = false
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
  gap: 14px;
}

.reading-card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  padding: 20px 24px;
  transition: all 0.3s var(--ease-smooth);
  box-shadow: var(--shadow-sm);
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
  margin-bottom: 14px;
}

/* ========== CELL TYPE GRID ========== */

.cell-types-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.cell-type-card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s var(--ease-smooth), box-shadow 0.3s var(--ease-smooth);
}

.cell-type-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.cell-type-card.procariota {
  border-top: 3px solid #b45309;
}

.cell-type-card.eucariota {
  border-top: 3px solid var(--primary-light);
}

.cell-type-card h3 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  margin-bottom: 12px;
}

.cell-type-card.procariota h3 {
  color: #d97706;
}

.cell-type-card.eucariota h3 {
  color: var(--teal);
}

.cell-image-wrapper {
  width: 100%;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 14px;
  border: 1px solid var(--border-light);
}

.cell-image {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.4s var(--ease-smooth);
}

.cell-image:hover {
  transform: scale(1.04);
}

.cell-type-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 12px;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  padding: 5px 0;
  font-size: 0.85rem;
  color: var(--text-light);
  display: flex;
  align-items: center;
  gap: 8px;
}

.feature-list li::before {
  content: '✓';
  color: var(--teal);
  font-weight: 700;
}

.cell-type-card.procariota .feature-list li::before {
  color: #d97706;
}

/* ========== COMPARISON TABLE ========== */

.comparison-table-wrapper {
  overflow-x: auto;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.comparison-table th {
  background: var(--bg-subtle);
  padding: 10px 14px;
  text-align: left;
  font-weight: 600;
  border-bottom: 2px solid var(--border);
}

.comparison-table th:first-child {
  border-radius: var(--radius-sm) 0 0 0;
}

.comparison-table th:last-child {
  border-radius: 0 var(--radius-sm) 0 0;
}

.comparison-table td {
  padding: 9px 14px;
  border-bottom: 1px solid var(--border-light);
  color: var(--text-muted);
}

.comparison-table tr:hover td {
  background: var(--bg-subtle);
}

.comparison-table .feature-name {
  font-weight: 600;
  color: var(--text);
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

.feature-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 32px 24px;
  text-align: center;
  box-shadow: var(--shadow);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.feature-text {
  font-size: 1.15rem;
  margin-bottom: 24px;
  line-height: 1.5;
  font-weight: 500;
}

.type-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-type {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 28px;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 600;
  color: white;
  min-width: 170px;
  justify-content: center;
  transition: all 0.25s var(--ease-smooth);
}

.btn-type:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.btn-type:active {
  transform: translateY(0);
}

.btn-type.procariota {
  background: linear-gradient(135deg, #b45309, #92400e);
}

.btn-type.eucariota {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
}

.btn-icon {
  font-size: 1.3rem;
}

.feature-count {
  margin-top: 16px;
  font-size: 0.8rem;
  color: var(--text-muted);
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
  flex: 1;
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

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
  flex-wrap: wrap;
}

/* ========== TRANSITIONS ========== */

.card-flip-enter-active {
  animation: flipIn 0.4s var(--ease-spring);
}

.card-flip-leave-active {
  animation: flipOut 0.25s var(--ease-smooth);
}

@keyframes flipIn {
  0% { transform: perspective(400px) rotateX(10deg); opacity: 0; }
  100% { transform: perspective(400px) rotateX(0); opacity: 1; }
}

@keyframes flipOut {
  0% { transform: perspective(400px) rotateX(0); opacity: 1; }
  100% { transform: perspective(400px) rotateX(-10deg); opacity: 0; }
}

.fade-enter-active {
  animation: fadeIn 0.3s var(--ease-smooth);
}

.fade-leave-active {
  animation: fadeIn 0.2s var(--ease-smooth) reverse;
}

@media (max-width: 700px) {
  .cell-types-grid {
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
