<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🌍</span>
      <h2>Origen de la vida</h2>
      <p>Descubre cómo aparecieron las primeras células en la Tierra</p>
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
        <h3>✨ ¿Qué es una célula?</h3>
        <p>{{ reading.conclusion }}</p>
      </div>
    </div>

    <div v-if="activeTab === 'play'" class="play-section">
      <div class="game-status">
        <div class="status-item">
          <span class="status-label">Completados</span>
          <span class="status-value">{{ ordered.length }} / 6</span>
        </div>
        <div class="status-item">
          <span class="status-label">Intentos</span>
          <span class="status-value">{{ attempts }}</span>
        </div>
        <div class="status-stars">
          <span v-for="i in 3" :key="i" class="star" :class="{ filled: i <= earnedStars }">★</span>
        </div>
      </div>

      <div class="timeline-visual">
        <div class="timeline-line"></div>
        <div
          v-for="(slot, i) in 6"
          :key="i"
          class="timeline-node"
          :class="{ filled: ordered[i], correct: checked && ordered[i]?.order === i + 1, incorrect: checked && ordered[i] && ordered[i].order !== i + 1 }"
          @click="removeFromSlot(i)"
        >
          <div class="node-dot">{{ i + 1 }}</div>
          <div class="node-content">
            <div v-if="ordered[i]" class="node-card">
              <span>{{ ordered[i].text }}</span>
              <button class="node-remove" @click.stop="removeFromSlot(i)">×</button>
            </div>
            <div v-else class="node-empty">
              <span class="drop-hint">Coloca aquí</span>
            </div>
          </div>
        </div>
      </div>

      <div class="phase-pool">
        <h4>🧩 Fases disponibles</h4>
        <p class="pool-hint">Toca una fase para colocarla en el primer espacio vacío</p>
        <div class="pool-cards">
          <button
            v-for="phase in available"
            :key="phase.id"
            class="phase-btn"
            @click="addPhase(phase)"
          >
            <span class="phase-icon">{{ phaseIcons[phase.id - 1] }}</span>
            <span>{{ phase.text }}</span>
          </button>
        </div>
        <div v-if="available.length === 0 && !checked" class="pool-empty">
          ¡Todas las fases están colocadas!
        </div>
      </div>

      <div v-if="checked" class="feedback" :class="allCorrect ? 'success' : 'error'">
        <div class="feedback-icon">{{ allCorrect ? '🎉' : '🤔' }}</div>
        <div class="feedback-text">
          <strong>{{ allCorrect ? '¡Orden correcto!' : 'Algo no está en orden' }}</strong>
          <span>{{ allCorrect ? '¡Excelente! Has reconstruido la historia del origen de la vida.' : 'Revisa las fases marcadas en rojo e inténtalo de nuevo.' }}</span>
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
        <button
          class="btn btn-primary"
          :disabled="ordered.length < 6 || checked"
          @click="checkOrder"
        >
          ✓ Verificar orden
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { originPhases, originReading } from '../../data/modules'

export default {
  name: 'OriginTimeline',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: 0,
      reading: originReading,
      phaseIcons: ['⚡', '💧', '🧬', '🛡️', '🦠', '🔬'],
      pool: [...originPhases].sort(() => Math.random() - 0.5),
      ordered: [],
      checked: false,
      attempts: 0,
      showCelebration: false
    }
  },
  computed: {
    available() {
      const usedIds = this.ordered.map(p => p.id)
      return this.pool.filter(p => !usedIds.includes(p.id))
    },
    allCorrect() {
      return this.checked && this.ordered.every((p, i) => p.order === i + 1)
    },
    earnedStars() {
      if (!this.allCorrect) return 0
      if (this.attempts <= 1) return 3
      if (this.attempts <= 2) return 2
      return 1
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Perfecto! Lo lograste en el primer intento. Eres un experto en el origen de la vida.'
      if (this.earnedStars === 2) return '¡Muy bien! Lo lograste en dos intentos. Sigue así.'
      return '¡Buen trabajo! Lo lograste. Sigue practicando para mejorar.'
    }
  },
  methods: {
    addPhase(phase) {
      if (this.ordered.length < 6 && !this.checked) {
        this.ordered.push(phase)
      }
    },
    removeFromSlot(index) {
      if (this.ordered[index] && !this.checked) {
        this.ordered.splice(index, 1)
      }
    },
    checkOrder() {
      this.checked = true
      this.attempts++
      if (this.allCorrect) {
        setTimeout(() => {
          this.showCelebration = true
        }, 800)
      }
    },
    resetGame() {
      this.pool = [...originPhases].sort(() => Math.random() - 0.5)
      this.ordered = []
      this.checked = false
      this.attempts = 0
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

.timeline-visual {
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  margin-bottom: 24px;
}

.timeline-line {
  position: absolute;
  left: 22px;
  top: 20px;
  bottom: 20px;
  width: 3px;
  background: linear-gradient(to bottom, var(--primary), var(--teal), var(--gold));
  border-radius: 4px;
  opacity: 0.3;
}

.timeline-node {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 14px;
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s var(--ease-smooth);
  position: relative;
  z-index: 1;
}

.timeline-node.filled {
  border-style: solid;
}

.timeline-node.correct {
  border-color: var(--success);
  background: var(--success-bg);
}

.timeline-node.incorrect {
  border-color: var(--error);
  background: var(--error-bg);
}

.node-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--bg-subtle);
  border: 2.5px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--text-muted);
  flex-shrink: 0;
  transition: all 0.3s var(--ease-smooth);
}

.timeline-node.filled .node-dot {
  background: var(--primary);
  border-color: var(--primary-light);
  color: #fff;
}

.timeline-node.correct .node-dot {
  background: var(--success);
  border-color: var(--success);
  color: #fff;
}

.timeline-node.incorrect .node-dot {
  background: var(--error);
  border-color: var(--error);
  color: #fff;
}

.node-content {
  flex: 1;
  min-height: 32px;
  display: flex;
  align-items: center;
}

.node-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text);
}

.node-remove {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--error-bg);
  color: var(--error);
  font-size: 0.85rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.node-remove:hover {
  opacity: 1;
}

.node-empty {
  display: flex;
  align-items: center;
  width: 100%;
}

.drop-hint {
  color: var(--text-muted);
  font-size: 0.82rem;
  font-style: italic;
}

.phase-pool {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 20px;
}

.phase-pool h4 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--text);
}

.pool-hint {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.pool-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.phase-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  background: var(--bg-subtle);
  color: var(--text);
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  border: 1.5px solid var(--border-light);
  transition: all 0.25s var(--ease-smooth);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}

.phase-btn:hover {
  border-color: var(--teal);
  background: var(--bg-card-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.phase-btn:active {
  transform: translateY(0);
}

.phase-icon {
  font-size: 1.3rem;
  flex-shrink: 0;
}

.pool-empty {
  text-align: center;
  padding: 12px;
  color: var(--teal);
  font-weight: 600;
  font-size: 0.9rem;
  animation: pulse 1.5s ease infinite;
}

.feedback {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  margin-top: 0;
  margin-bottom: 16px;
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

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 600px) {
  .pool-cards {
    grid-template-columns: 1fr;
  }

  .reading-card {
    padding: 16px;
  }

  .game-status {
    gap: 14px;
  }

  .timeline-node {
    padding: 6px 10px;
  }
}
</style>
