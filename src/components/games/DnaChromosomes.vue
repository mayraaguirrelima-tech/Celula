<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🧬</span>
      <h2>ADN y cromosomas</h2>
      <p>Descubre el código secreto que hace funcionar la vida</p>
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
        <h3>💡 En resumen</h3>
        <p>{{ reading.conclusion }}</p>
      </div>
    </div>

    <div v-if="activeTab === 'play'" class="play-section">
      <div class="game-status">
        <div class="status-item">
          <span class="status-label">Ronda</span>
          <span class="status-value">{{ currentRound }} / {{ totalRounds }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Puntos</span>
          <span class="status-value">{{ score }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Racha</span>
          <span class="status-value streak-value" :class="{ hot: streak >= 3, onfire: streak >= 5 }">
            {{ streak > 0 ? '🔥×' + streak : '—' }}
          </span>
        </div>
      </div>

      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>

      <div v-if="!gameOver" class="dna-battlefield">
        <div class="helix-visual" :class="{ pulse: showFeedback }">
          <div class="helix-left">
            <div class="base-display left-base" :class="currentBaseClass">
              <span class="base-letter">{{ currentBase }}</span>
              <span class="base-label">5'</span>
            </div>
          </div>
          <div class="helix-center">
            <div class="helix-bonds" v-for="n in 3" :key="n"></div>
            <div v-if="showFeedback" class="helix-spark"></div>
          </div>
          <div class="helix-right">
            <div v-if="lastResult === 'correct'" class="base-display right-base correct-base">
              <span class="base-letter">{{ correctAnswer }}</span>
              <span class="base-label">3'</span>
            </div>
            <div v-else-if="lastResult === 'wrong'" class="base-display right-base wrong-base">
              <span class="base-letter">{{ selectedAnswer }}</span>
              <span class="base-label">✗</span>
            </div>
            <div v-else class="base-display right-base empty-base">
              <span class="base-letter">?</span>
              <span class="base-label">3'</span>
            </div>
          </div>
        </div>

        <h3 class="round-prompt">Selecciona la base complementaria</h3>

        <div class="base-options" :class="{ disabled: waiting }">
          <button
            v-for="base in shuffledBases"
            :key="base"
            class="base-option-btn"
            :class="[
              `base-${base}`,
              {
                'option-correct': waiting && base === correctAnswer,
                'option-wrong': waiting && base === selectedAnswer && base !== correctAnswer
              }
            ]"
            :disabled="waiting"
            @click="selectBase(base)"
          >
            <span class="option-letter">{{ base }}</span>
          </button>
        </div>

        <div class="complement-rule">
          <span :class="{ active: currentBase === 'A' || currentBase === 'T' }">A ↔ T</span>
          <span class="rule-sep">|</span>
          <span :class="{ active: currentBase === 'G' || currentBase === 'C' }">G ↔ C</span>
        </div>
      </div>

      <div v-if="gameOver && !showCelebration" class="game-results">
        <div class="results-icon">{{ earnedStars === 3 ? '🏆' : earnedStars === 2 ? '🌟' : '💪' }}</div>
        <h3>¡Secuencia completada!</h3>

        <div class="results-dna">
          <div class="results-strand">
            <span v-for="(base, i) in playerSequence" :key="'p'+i" class="result-base" :class="'base-' + base">{{ base }}</span>
          </div>
          <div class="results-label">Tu secuencia</div>
        </div>

        <div class="final-score">
          <div class="score-item">
            <span class="score-num">{{ score }}</span>
            <span class="score-label">Puntos totales</span>
          </div>
          <div class="score-item">
            <span class="score-num">{{ correctCount }}/{{ totalRounds }}</span>
            <span class="score-label">Aciertos</span>
          </div>
          <div class="score-item">
            <span class="score-num">×{{ maxStreak }}</span>
            <span class="score-label">Racha máxima</span>
          </div>
        </div>

        <div class="results-stars">
          <span v-for="i in 3" :key="i" class="star big" :class="{ filled: i <= earnedStars }">★</span>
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
          <div class="final-score-mini">
            <span>{{ score }} pts</span>
            <span>|</span>
            <span>{{ correctCount }}/{{ totalRounds }} aciertos</span>
            <span>|</span>
            <span>Racha: ×{{ maxStreak }}</span>
          </div>
          <button class="btn btn-success" @click.stop="$emit('complete')">Continuar</button>
        </div>
      </div>

      <div class="actions">
        <button class="btn btn-secondary" @click="resetGame">🔄 Reiniciar</button>
        <button v-if="gameOver && !showCelebration" class="btn btn-success" @click="showCelebration = true">
          Completar módulo
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { dnaReading } from '../../data/modules'

const ALL_BASES = ['A', 'T', 'G', 'C']

function complement(base) {
  return { A: 'T', T: 'A', G: 'C', C: 'G' }[base]
}

function generateSequence(length) {
  const bases = ['A', 'T', 'G', 'C']
  return Array.from({ length }, () => bases[Math.floor(Math.random() * 4)])
}

export default {
  name: 'DnaChromosomes',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: 0,
      reading: dnaReading,
      totalRounds: 16,
      currentRound: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      currentBase: null,
      correctAnswer: null,
      selectedAnswer: null,
      waiting: false,
      lastResult: null,
      showFeedback: false,
      showCelebration: false,
      playerSequence: [],
      sequence: [],
      shuffledBases: []
    }
  },
  computed: {
    progressPercent() {
      return (this.currentRound / this.totalRounds) * 100
    },
    gameOver() {
      return this.currentRound >= this.totalRounds
    },
    earnedStars() {
      const pct = this.correctCount / this.totalRounds
      if (pct >= 0.9) return 3
      if (pct >= 0.7) return 2
      return 1
    },
    currentBaseClass() {
      return 'base-' + this.currentBase
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Increíble! Emparejaste casi todas las bases. Eres un verdadero experto en ADN.'
      if (this.earnedStars === 2) return '¡Muy bien! Tienes buen conocimiento del código genético. Sigue practicando.'
      return '¡Buen esfuerzo! Repasa las reglas de complementariedad A↔T, G↔C y vuelve a intentarlo.'
    }
  },
  created() {
    this.startRound()
  },
  methods: {
    startRound() {
      this.sequence = generateSequence(this.totalRounds)
      this.nextBase()
    },
    nextBase() {
      if (this.currentRound >= this.totalRounds) return
      this.currentBase = this.sequence[this.currentRound]
      this.correctAnswer = complement(this.currentBase)
      this.selectedAnswer = null
      this.lastResult = null
      this.showFeedback = false
      this.waiting = false
      this.shuffledBases = [...ALL_BASES].sort(() => Math.random() - 0.5)
    },
    selectBase(base) {
      if (this.waiting || this.gameOver) return
      this.waiting = true
      this.selectedAnswer = base

      if (base === this.correctAnswer) {
        this.lastResult = 'correct'
        this.score += 10 + Math.min(this.streak * 2, 10)
        this.streak++
        this.correctCount++
        if (this.streak > this.maxStreak) this.maxStreak = this.streak
      } else {
        this.lastResult = 'wrong'
        this.streak = 0
      }

      this.playerSequence.push(base)
      this.showFeedback = true

      setTimeout(() => {
        this.currentRound++
        if (this.currentRound >= this.totalRounds) {
          this.showFeedback = false
        } else {
          this.nextBase()
        }
      }, 700)
    },
    resetGame() {
      this.currentRound = 0
      this.score = 0
      this.streak = 0
      this.maxStreak = 0
      this.correctCount = 0
      this.playerSequence = []
      this.showCelebration = false
      this.sequence = generateSequence(this.totalRounds)
      this.nextBase()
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

.streak-value {
  transition: color 0.3s, transform 0.3s;
}

.streak-value.hot {
  color: #f97316;
}

.streak-value.onfire {
  color: #ef4444;
  animation: pulse 0.6s ease infinite;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: var(--bg-subtle);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 24px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--teal), var(--gold));
  border-radius: 4px;
  transition: width 0.4s var(--ease-smooth);
}

/* ========== DNA HELIX VISUAL ========== */

.dna-battlefield {
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 28px 20px;
  text-align: center;
  box-shadow: var(--shadow);
}

.helix-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
  min-height: 100px;
}

.helix-visual.pulse {
  animation: helixPulse 0.5s var(--ease-smooth);
}

.helix-left, .helix-right {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.base-display {
  width: 64px;
  height: 72px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  transition: all 0.3s var(--ease-spring);
}

.base-letter {
  font-size: 1.8rem;
  font-weight: 800;
  line-height: 1;
}

.base-label {
  font-size: 0.65rem;
  font-weight: 600;
  opacity: 0.7;
}

.left-base.base-A { background: linear-gradient(135deg, #06b6d4, #0891b2); color: white; }
.left-base.base-T { background: linear-gradient(135deg, #f59e0b, #d97706); color: white; }
.left-base.base-G { background: linear-gradient(135deg, #10b981, #059669); color: white; }
.left-base.base-C { background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; }

.right-base.correct-base {
  background: linear-gradient(135deg, #34d399, #059669);
  color: white;
  animation: basePop 0.3s var(--ease-spring);
}

.right-base.wrong-base {
  background: linear-gradient(135deg, #f87171, #dc2626);
  color: white;
  animation: shake 0.4s ease;
}

.right-base.empty-base {
  background: var(--bg-subtle);
  border: 2px dashed var(--border);
  color: var(--text-muted);
}

.helix-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  position: relative;
  width: 40px;
}

.helix-bonds {
  width: 3px;
  height: 12px;
  background: var(--accent);
  border-radius: 2px;
  opacity: 0.4;
}

.helix-spark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--gold);
  animation: sparkFade 0.6s ease forwards;
}

.round-prompt {
  font-size: 1rem;
  color: var(--text-muted);
  margin-bottom: 20px;
  font-weight: 500;
}

/* ========== BASE OPTIONS ========== */

.base-options {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

.base-options.disabled {
  pointer-events: none;
}

.base-option-btn {
  width: 70px;
  height: 70px;
  border-radius: 16px;
  font-size: 1.6rem;
  font-weight: 800;
  color: white;
  border: 3px solid transparent;
  transition: all 0.25s var(--ease-spring);
  position: relative;
}

.base-option-btn:hover:not(:disabled) {
  transform: translateY(-6px) scale(1.05);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.base-option-btn.base-A {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}
.base-option-btn.base-T {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.base-option-btn.base-G {
  background: linear-gradient(135deg, #10b981, #059669);
}
.base-option-btn.base-C {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.base-option-btn.option-correct {
  border-color: var(--success);
  box-shadow: 0 0 20px rgba(52, 211, 153, 0.4);
  animation: basePop 0.3s var(--ease-spring);
}

.base-option-btn.option-wrong {
  border-color: var(--error);
  box-shadow: 0 0 20px rgba(248, 113, 113, 0.4);
  animation: shake 0.4s ease;
}

.base-option-btn:disabled:not(.option-correct):not(.option-wrong) {
  opacity: 0.4;
  transform: scale(0.9);
}

.option-letter {
  position: relative;
  z-index: 1;
}

.complement-rule {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 12px;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.complement-rule span.active {
  color: var(--gold);
  font-weight: 600;
}

.rule-sep {
  opacity: 0.3;
}

/* ========== GAME RESULTS ========== */

.game-results {
  text-align: center;
  padding: 28px 20px;
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  animation: fadeUp 0.5s var(--ease-smooth);
}

.results-icon {
  font-size: 3rem;
  margin-bottom: 8px;
}

.game-results h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--text);
  margin-bottom: 16px;
}

.results-dna {
  margin-bottom: 20px;
}

.results-strand {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.result-base {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
  color: white;
}

.result-base.base-A { background: linear-gradient(135deg, #06b6d4, #0891b2); }
.result-base.base-T { background: linear-gradient(135deg, #f59e0b, #d97706); }
.result-base.base-G { background: linear-gradient(135deg, #10b981, #059669); }
.result-base.base-C { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }

.results-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.final-score {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.score-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.score-num {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--gold);
}

.score-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.results-stars {
  display: flex;
  justify-content: center;
  gap: 4px;
}

.star {
  font-size: 1.4rem;
  color: var(--border);
  transition: color 0.3s var(--ease-smooth);
}

.star.filled {
  color: var(--gold);
}

.star.big {
  font-size: 2.4rem;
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
  max-width: 420px;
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
  margin-bottom: 8px;
  line-height: 1.6;
}

.final-score-mini {
  display: flex;
  justify-content: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 20px;
}

/* ========== ANIMATIONS ========== */

@keyframes basePop {
  0% { transform: scale(0.8); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
}

@keyframes helixPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
}

@keyframes sparkFade {
  0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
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

@media (max-width: 600px) {
  .reading-card {
    padding: 16px;
  }

  .game-status {
    gap: 14px;
  }

  .base-option-btn {
    width: 60px;
    height: 60px;
    font-size: 1.3rem;
  }

  .base-display {
    width: 52px;
    height: 60px;
  }

  .base-letter {
    font-size: 1.4rem;
  }
}
</style>
