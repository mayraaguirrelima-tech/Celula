<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🚪</span>
      <h2>Membrana celular</h2>
      <p>Descubre cómo la célula controla lo que entra y lo que sale</p>
    </div>

    <div class="module-tabs">
      <button :class="['tab-btn', { active: activeTab === 'read' }]" @click="activeTab = 'read'">📖 Leer</button>
      <button :class="['tab-btn', { active: activeTab === 'play' }]" @click="activeTab = 'play'">🎮 Jugar</button>
    </div>

    <div v-if="activeTab === 'read'" class="reading-section">
      <div class="reading-card intro-card">
        <p>{{ reading.introduction }}</p>
      </div>

      <div class="membrane-diagram">
        <div class="diagram-label outside">Exterior</div>
        <div class="bilayer">
          <div class="lipid" v-for="n in 10" :key="n">
            <div class="head"></div>
            <div class="tails"></div>
          </div>
        </div>
        <div class="diagram-label inside">Interior</div>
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
          <span class="status-label">Pregunta</span>
          <span class="status-value">{{ currentIndex + 1 }} / {{ questions.length }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Aciertos</span>
          <span class="status-value">{{ score }}</span>
        </div>
        <div class="status-stars">
          <span v-for="i in 3" :key="i" class="star" :class="{ filled: i <= earnedStars }">★</span>
        </div>
      </div>

      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>

      <transition name="card-flip" mode="out-in">
        <div v-if="currentQuestion && !showCelebration" :key="currentQuestion.id" class="question-card">
          <div class="membrane-visual">
            <div class="outside">Exterior</div>
            <div class="membrane-line">
              <span v-for="n in 6" :key="n" class="phospholipid"></span>
            </div>
            <div class="inside">Interior</div>
          </div>

          <p class="scenario">{{ currentQuestion.scenario }}</p>

          <div class="options">
            <button
              v-for="(opt, idx) in currentQuestion.options"
              :key="idx"
              class="option-btn"
              :class="optionClass(idx)"
              :disabled="answered"
              @click="selectOption(idx)"
            >
              <span class="option-letter">{{ optionLetters[idx] }}</span>
              <span>{{ opt }}</span>
            </button>
          </div>

          <transition name="fade">
            <div v-if="answered" class="feedback" :class="selectedOption === currentQuestion.correct ? 'success' : 'error'">
              <div class="feedback-icon">{{ selectedOption === currentQuestion.correct ? '✅' : '❌' }}</div>
              <div class="feedback-text">
                <strong>{{ selectedOption === currentQuestion.correct ? '¡Correcto!' : 'Incorrecto' }}</strong>
                <span>{{ currentQuestion.explanation }}</span>
              </div>
            </div>
          </transition>
        </div>
      </transition>

      <div v-if="finished && !showCelebration" class="feedback success">
        <div class="feedback-icon">🎉</div>
        <div class="feedback-text">
          <strong>¡Completaste todas las preguntas!</strong>
          <span>Has aprendido los mecanismos de transporte de la membrana celular.</span>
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
          v-if="answered && currentIndex < questions.length - 1"
          class="btn btn-primary"
          @click="nextQuestion"
        >Siguiente →</button>
        <button
          v-if="finished && !showCelebration"
          class="btn btn-success"
          @click="showCelebration = true"
        >Completar módulo</button>
      </div>
    </div>
  </div>
</template>

<script>
import { transportQuestions, membraneReading } from '../../data/modules'

export default {
  name: 'MembraneTransport',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: 0,
      reading: membraneReading,
      optionLetters: ['A', 'B', 'C'],
      questions: transportQuestions,
      currentIndex: 0,
      answered: false,
      selectedOption: null,
      score: 0,
      showCelebration: false
    }
  },
  computed: {
    currentQuestion() {
      return this.questions[this.currentIndex] || null
    },
    finished() {
      return this.currentIndex >= this.questions.length - 1 && this.answered
    },
    progressPercent() {
      return ((this.currentIndex + (this.answered ? 1 : 0)) / this.questions.length) * 100
    },
    earnedStars() {
      if (!this.finished) return 0
      if (this.score === this.questions.length) return 3
      if (this.score >= this.questions.length - 1) return 2
      return 1
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Perfecto! Respondiste todo correctamente. Eres un experto en la membrana celular.'
      if (this.earnedStars === 2) return '¡Muy bien! Solo fallaste una. Sigue así.'
      return '¡Buen trabajo! Repasa los conceptos y vuelve a intentarlo para mejorar.'
    }
  },
  methods: {
    selectOption(idx) {
      if (this.answered) return
      this.selectedOption = idx
      this.answered = true
      if (idx === this.currentQuestion.correct) {
        this.score++
      }
    },
    optionClass(idx) {
      if (!this.answered) return {}
      if (idx === this.currentQuestion.correct) return { correct: true }
      if (idx === this.selectedOption) return { wrong: true }
      return { dimmed: true }
    },
    nextQuestion() {
      this.currentIndex++
      this.answered = false
      this.selectedOption = null
    },
    resetGame() {
      this.currentIndex = 0
      this.answered = false
      this.selectedOption = null
      this.score = 0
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

/* ========== MEMBRANE DIAGRAM ========== */

.membrane-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 20px;
  background: var(--bg-card);
  border-radius: var(--radius);
  border: 1px solid var(--border-light);
}

.diagram-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.bilayer {
  display: flex;
  gap: 6px;
  padding: 8px 0;
}

.lipid {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.head {
  width: 16px;
  height: 10px;
  border-radius: 4px;
  background: #ec4899;
}

.tails {
  width: 4px;
  height: 16px;
  border-radius: 2px;
  background: #f9a8d4;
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

.question-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  box-shadow: var(--shadow);
}

.membrane-visual {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 24px;
  height: 60px;
  border-radius: 12px;
  overflow: hidden;
}

.outside, .inside {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: var(--text-muted);
  height: 100%;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.outside {
  background: rgba(59, 130, 246, 0.08);
}

.inside {
  background: rgba(16, 185, 129, 0.08);
}

.membrane-line {
  width: 10px;
  height: 100%;
  background: repeating-linear-gradient(
    180deg,
    #ec4899 0px,
    #ec4899 3px,
    #f9a8d4 3px,
    #f9a8d4 6px
  );
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.scenario {
  font-size: 1.05rem;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.6;
  font-weight: 500;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.option-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  color: var(--text);
  font-size: 0.92rem;
  text-align: left;
  border: 1.5px solid var(--border-light);
  transition: all 0.25s var(--ease-smooth);
}

.option-btn:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--bg-card-hover);
  transform: translateX(4px);
}

.option-letter {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.option-btn.correct {
  border-color: var(--success);
  background: var(--success-bg);
}

.option-btn.correct .option-letter {
  background: var(--success);
}

.option-btn.wrong {
  border-color: var(--error);
  background: var(--error-bg);
}

.option-btn.wrong .option-letter {
  background: var(--error);
}

.option-btn.dimmed {
  opacity: 0.5;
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

@media (max-width: 600px) {
  .reading-card {
    padding: 16px;
  }

  .game-status {
    gap: 14px;
  }
}
</style>
