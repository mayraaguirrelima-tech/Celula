<template>
  <div class="game-container">
    <div class="game-header">
      <span class="emoji">🔬</span>
      <h2>Observación en el laboratorio</h2>
      <p>Usa el microscopio para identificar las estructuras de una célula animal</p>
    </div>

    <div class="module-tabs">
      <button :class="['tab-btn', { active: activeTab === 'read' }]" @click="activeTab = 'read'">📖 Leer</button>
      <button :class="['tab-btn', { active: activeTab === 'play' }]" @click="activeTab = 'play'">🔬 Laboratorio</button>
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

    <div v-if="activeTab === 'play'" class="lab-section">
      <div class="lab-layout">
        <div class="microscope-area">
          <div class="microscope-body">
            <div class="eyepiece">
              <div class="eyepiece-top"></div>
              <div class="eyepiece-neck"></div>
            </div>
            <div class="microscope-arm">
              <div class="revolver">
                <div class="objective" v-for="n in 3" :key="'obj'+n" :class="{ active: objectiveIndex === n - 1 }">
                  <span>{{ ['4×', '10×', '40×'][n - 1] }}</span>
                </div>
              </div>
              <div class="stage">
                <div class="stage-clip left"></div>
                <div class="stage-clip right"></div>
                <div class="slide-label">Muestra</div>
              </div>
              <div class="knobs">
                <div class="knob macro" @mousedown.prevent="startKnobDrag($event, 'macro')">
                  <div class="knob-grip"></div>
                </div>
                <div class="knob micro" @mousedown.prevent="startKnobDrag($event, 'micro')">
                  <div class="knob-grip"></div>
                </div>
              </div>
              <div class="base"></div>
            </div>
          </div>

          <div class="viewport-wrapper">
            <div class="viewport-ring">
              <div class="viewport" ref="viewport">
                <div class="cell-view" :style="cellViewStyle">
                  <div class="membrane-ring" :class="{ visible: isVisible('membrana') }">
                    <span v-if="identified.includes('membrana')" class="struct-label membrana-label">Membrana</span>
                  </div>
                  <div class="cytoplasm-bg" :class="{ visible: isVisible('citoplasma') }">
                    <span v-if="identified.includes('citoplasma')" class="struct-label citoplasma-label">Citoplasma</span>
                  </div>
                  <div class="nucleus" :class="{ visible: isVisible('nucleo') }">
                    <div class="nucleolus-inner" :class="{ visible: isVisible('nucleolo') }"></div>
                    <span v-if="identified.includes('nucleo')" class="struct-label nucleo-label">Núcleo</span>
                    <span v-if="identified.includes('nucleolo')" class="struct-label nucleolo-label">Nucléolo</span>
                  </div>
                  <div class="mitochondria m1" :class="{ visible: isVisible('mitocondria') }">
                    <div class="cristae"></div>
                  </div>
                  <div class="mitochondria m2" :class="{ visible: isVisible('mitocondria') }">
                    <div class="cristae"></div>
                  </div>
                  <div class="golgi" :class="{ visible: isVisible('golgi') }">
                    <div class="golgi-stack" v-for="n in 4" :key="n"></div>
                    <span v-if="identified.includes('golgi')" class="struct-label golgi-label">Golgi</span>
                  </div>
                  <div class="ribosome r1" :class="{ visible: isVisible('ribosoma') }"></div>
                  <div class="ribosome r2" :class="{ visible: isVisible('ribosoma') }"></div>
                  <div class="ribosome r3" :class="{ visible: isVisible('ribosoma') }"></div>
                  <div class="ribosome r4" :class="{ visible: isVisible('ribosoma') }"></div>
                  <div class="ribosome r5" :class="{ visible: isVisible('ribosoma') }"></div>
                  <div class="ribosome r6" :class="{ visible: isVisible('ribosoma') }"></div>
                </div>
                <div class="blur-layer" :style="{ opacity: blurAmount }"></div>
                <div class="reticle">
                  <div class="crosshair-h"></div>
                  <div class="crosshair-v"></div>
                  <div class="reticle-ring"></div>
                </div>
                <div class="viewport-info">
                  <span class="mag-display">{{ ['4×', '10×', '40×'][objectiveIndex] }}</span>
                  <span class="focus-display">F: {{ focus }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="controls-panel">
          <div class="panel-section">
            <h4>🎯 Enfoque</h4>
            <div class="knob-control">
              <label>Macrométrico</label>
              <input type="range" v-model.number="focus" min="0" max="100" class="focus-slider" />
              <div class="slider-marks">
                <span v-for="n in 5" :key="n" class="mark" :class="{ active: focus >= n * 20 }"></span>
              </div>
            </div>
            <div class="knob-control fine">
              <label>Micrométrico</label>
              <input type="range" v-model.number="fineFocus" min="-5" max="5" class="fine-slider" />
              <span class="fine-value">{{ fineFocus > 0 ? '+' : '' }}{{ fineFocus }}</span>
            </div>
          </div>

          <div class="panel-section">
            <h4>🔬 Aumento</h4>
            <div class="objective-selector">
              <button
                v-for="(mag, i) in ['4×', '10×', '40×']"
                :key="i"
                class="obj-btn"
                :class="{ active: objectiveIndex === i }"
                @click="objectiveIndex = i"
              >
                <span class="obj-mag">{{ mag }}</span>
                <span class="obj-label">{{ ['Bajo', 'Medio', 'Alto'][i] }}</span>
              </button>
            </div>
          </div>

          <div class="panel-section checklist">
            <h4>📋 Identifica estructuras</h4>
            <p class="checklist-hint">Ajusta el enfoque hasta ver la estructura, luego tócala para identificarla</p>
            <div class="checklist-items">
              <div
                v-for="s in structures"
                :key="s.id"
                class="check-item"
                :class="{
                  identified: identified.includes(s.id),
                  visible: isVisible(s.id) && !identified.includes(s.id),
                  locked: !isVisible(s.id) && !identified.includes(s.id)
                }"
                @click="identify(s)"
              >
                <div class="check-icon">
                  <span v-if="identified.includes(s.id)">✓</span>
                  <span v-else-if="isVisible(s.id)">●</span>
                  <span v-else>○</span>
                </div>
                <span class="check-name">{{ s.name }}</span>
                <span class="check-range">{{ s.minFocus }}–{{ s.maxFocus }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="feedback" class="feedback" :class="feedback.type">
        <div class="feedback-icon">{{ feedback.type === 'success' ? '✅' : '❌' }}</div>
        <div class="feedback-text">
          <strong>{{ feedback.type === 'success' ? '¡Identificado!' : 'Aún no visible' }}</strong>
          <span>{{ feedback.message }}</span>
        </div>
      </div>

      <div v-if="allIdentified && !showCelebration" class="feedback success">
        <div class="feedback-icon">🎉</div>
        <div class="feedback-text">
          <strong>¡Has identificado todas las estructuras!</strong>
          <span>Excelente trabajo con el microscopio. Conoces bien la célula animal.</span>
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
        <button class="btn btn-secondary" @click="resetLab">🔄 Reiniciar</button>
        <button v-if="allIdentified && !showCelebration" class="btn btn-success" @click="showCelebration = true">
          Completar módulo
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { microscopeStructures, microscopeReading } from '../../data/modules'

export default {
  name: 'MicroscopeLab',
  emits: ['back', 'complete'],
  data() {
    return {
      activeTab: 'read',
      expandedSection: 0,
      reading: microscopeReading,
      structures: microscopeStructures,
      focus: 30,
      fineFocus: 0,
      objectiveIndex: 0,
      identified: [],
      feedback: null,
      showCelebration: false
    }
  },
  computed: {
    effectiveFocus() {
      return Math.max(0, Math.min(100, this.focus + this.fineFocus * 2))
    },
    blurAmount() {
      const optimal = 70
      return Math.min(Math.abs(this.effectiveFocus - optimal) / 50, 1) * 0.9
    },
    zoomScale() {
      return [0.8, 1.0, 1.3][this.objectiveIndex]
    },
    cellViewStyle() {
      return { transform: `scale(${this.zoomScale})` }
    },
    identifiedCount() {
      return this.identified.length
    },
    allIdentified() {
      return this.identified.length === this.structures.length
    },
    earnedStars() {
      if (!this.allIdentified) return 0
      return this.identified.length === this.structures.length ? 3 : 2
    },
    celebrationMessage() {
      if (this.earnedStars === 3) return '¡Excelente! Has dominado el uso del microscopio y conoces todas las estructuras de la célula animal.'
      return '¡Buen trabajo! Sigue practicando con el microscopio para identificar mejor las estructuras celulares.'
    }
  },
  methods: {
    isVisible(id) {
      const s = this.structures.find(st => st.id === id)
      const ef = this.effectiveFocus
      return ef >= s.minFocus && ef <= s.maxFocus
    },
    identify(structure) {
      if (this.identified.includes(structure.id)) return

      if (this.isVisible(structure.id)) {
        this.identified.push(structure.id)
        this.feedback = { type: 'success', message: `${structure.name} identificada correctamente.` }
      } else {
        this.feedback = {
          type: 'error',
          message: `Ajusta el enfoque entre ${structure.minFocus}% y ${structure.maxFocus}% para ver ${structure.name}.`
        }
      }

      setTimeout(() => { this.feedback = null }, 2500)
    },
    startKnobDrag() {
    },
    resetLab() {
      this.focus = 30
      this.fineFocus = 0
      this.objectiveIndex = 0
      this.identified = []
      this.feedback = null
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

/* ========== LAB SECTION ========== */

.lab-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

/* ========== MICROSCOPE BODY ========== */

.microscope-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.microscope-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.eyepiece {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.eyepiece-top {
  width: 60px;
  height: 18px;
  background: linear-gradient(180deg, #2d3748, #4a5568);
  border-radius: 6px 6px 0 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.eyepiece-neck {
  width: 28px;
  height: 20px;
  background: linear-gradient(180deg, #4a5568, #2d3748);
  border-left: 1px solid rgba(255, 255, 255, 0.08);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.microscope-arm {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  background: linear-gradient(180deg, #1a202c, #2d3748);
  border-radius: 4px 4px 0 0;
  padding: 16px 0 0;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.revolver {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
}

.objective {
  width: 44px;
  height: 52px;
  background: linear-gradient(180deg, #4a5568, #2d3748);
  border-radius: 3px 3px 8px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--text-muted);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: all 0.3s var(--ease-smooth);
}

.objective.active {
  background: linear-gradient(180deg, var(--primary), var(--primary-light));
  color: #fff;
  box-shadow: 0 0 12px rgba(30, 74, 127, 0.3);
  transform: translateY(4px);
}

.stage {
  width: 85%;
  height: 14px;
  background: linear-gradient(180deg, #374151, #4a5568);
  border-radius: 2px;
  position: relative;
  margin-bottom: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.stage-clip {
  position: absolute;
  top: -4px;
  width: 20px;
  height: 10px;
  background: #6b7280;
  border-radius: 0 0 3px 3px;
}

.stage-clip.left { left: 30%; }
.stage-clip.right { right: 30%; }

.slide-label {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.55rem;
  color: var(--text-muted);
  background: rgba(0, 0, 0, 0.3);
  padding: 1px 8px;
  border-radius: 3px;
}

.knobs {
  display: flex;
  gap: 20px;
  padding: 10px 0;
}

.knob {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #6b7280, #374151);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.knob:active {
  cursor: grabbing;
}

.knob-grip {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 40%, #9ca3af, #6b7280);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.knob.micro {
  width: 24px;
  height: 24px;
}

.knob.micro .knob-grip {
  width: 12px;
  height: 12px;
}

.base {
  width: 90%;
  height: 8px;
  background: linear-gradient(180deg, #374151, #1f2937);
  border-radius: 0 0 4px 4px;
}

/* ========== VIEWPORT ========== */

.viewport-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
}

.viewport-ring {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #374151, #111827);
  padding: 16px;
  box-shadow: inset 0 4px 20px rgba(0, 0, 0, 0.6), 0 4px 20px rgba(0, 0, 0, 0.3);
  border: 2px solid #4a5568;
}

.viewport {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  background: #1a2332;
}

.cell-view {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.3s var(--ease-smooth);
}

.membrane-ring {
  position: absolute;
  inset: 8%;
  border: 2px dashed rgba(236, 72, 153, 0);
  border-radius: 50%;
  transition: border-color 0.5s, box-shadow 0.5s;
}

.membrane-ring.visible {
  border-color: rgba(236, 72, 153, 0.7);
  box-shadow: 0 0 12px rgba(236, 72, 153, 0.15);
}

.cytoplasm-bg {
  position: absolute;
  inset: 10%;
  background: rgba(254, 240, 138, 0);
  border-radius: 50%;
  transition: background 0.5s;
}

.cytoplasm-bg.visible {
  background: rgba(254, 240, 138, 0.2);
}

.nucleus {
  position: absolute;
  top: 30%;
  left: 32%;
  width: 32%;
  height: 32%;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.5s, box-shadow 0.5s;
}

.nucleus.visible {
  background: radial-gradient(circle at 40% 35%, rgba(129, 140, 248, 0.7), rgba(99, 102, 241, 0.5));
  box-shadow: 0 0 16px rgba(99, 102, 241, 0.2);
}

.nucleolus-inner {
  position: absolute;
  top: 25%;
  left: 30%;
  width: 30%;
  height: 30%;
  border-radius: 50%;
  background: rgba(79, 70, 229, 0);
  transition: background 0.5s;
}

.nucleolus-inner.visible {
  background: rgba(79, 70, 229, 0.7);
}

.mitochondria {
  position: absolute;
  width: 14%;
  height: 8%;
  border-radius: 4px;
  background: rgba(34, 197, 94, 0);
  transition: background 0.5s, box-shadow 0.5s;
  overflow: hidden;
}

.mitochondria.m1 { top: 48%; left: 16%; }
.mitochondria.m2 { top: 38%; left: 62%; }

.mitochondria.visible {
  background: rgba(34, 197, 94, 0.35);
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.15);
}

.cristae {
  position: absolute;
  top: 20%;
  left: 10%;
  width: 80%;
  height: 60%;
  background: repeating-linear-gradient(
    90deg,
    rgba(21, 128, 61, 0.5) 0px,
    rgba(21, 128, 61, 0.5) 2px,
    transparent 2px,
    transparent 6px
  );
  border-radius: 1px;
}

.golgi {
  position: absolute;
  top: 56%;
  left: 52%;
  width: 22%;
  height: 18%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: rgba(251, 146, 60, 0);
  border-radius: 6px;
  transition: background 0.5s;
}

.golgi.visible {
  background: rgba(251, 146, 60, 0.15);
}

.golgi-stack {
  width: 70%;
  height: 3px;
  border-radius: 2px;
  background: rgba(251, 146, 60, 0);
  transition: background 0.5s;
}

.golgi.visible .golgi-stack {
  background: rgba(251, 146, 60, 0.7);
}

.golgi-stack:nth-child(2) { width: 55%; }
.golgi-stack:nth-child(3) { width: 70%; }
.golgi-stack:nth-child(4) { width: 45%; }

.ribosome {
  position: absolute;
  width: 5%;
  height: 5%;
  border-radius: 3px;
  background: rgba(236, 72, 153, 0);
  transition: background 0.4s;
}

.ribosome.r1 { top: 22%; left: 13%; }
.ribosome.r2 { top: 28%; left: 68%; }
.ribosome.r3 { top: 42%; left: 46%; }
.ribosome.r4 { top: 55%; left: 24%; }
.ribosome.r5 { top: 62%; left: 60%; }
.ribosome.r6 { top: 35%; left: 22%; }

.ribosome.visible {
  background: rgba(236, 72, 153, 0.5);
}

.struct-label {
  position: absolute;
  font-size: 0.5rem;
  font-weight: 700;
  color: #fff;
  background: rgba(0, 0, 0, 0.6);
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
}

.membrana-label { top: 2%; left: 50%; transform: translateX(-50%); }
.citoplasma-label { top: 50%; left: 50%; transform: translate(-50%, -50%); }
.nucleo-label { top: -12px; left: 50%; transform: translateX(-50%); }
.nucleolo-label { top: 50%; left: -10px; transform: translateY(-50%); }
.golgi-label { bottom: -10px; left: 50%; transform: translateX(-50%); }

.blur-layer {
  position: absolute;
  inset: 0;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  pointer-events: none;
  transition: opacity 0.3s;
  border-radius: 50%;
}

.reticle {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.crosshair-h {
  position: absolute;
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
}

.crosshair-v {
  position: absolute;
  height: 100%;
  width: 1px;
  background: rgba(255, 255, 255, 0.12);
}

.reticle-ring {
  width: 60%;
  height: 60%;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.viewport-info {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  font-size: 0.6rem;
  color: rgba(255, 255, 255, 0.4);
  background: rgba(0, 0, 0, 0.3);
  padding: 2px 10px;
  border-radius: 4px;
  pointer-events: none;
}

/* ========== CONTROLS PANEL ========== */

.controls-panel {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: var(--shadow);
}

.panel-section h4 {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
}

.knob-control {
  margin-bottom: 12px;
}

.knob-control label {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 6px;
  display: block;
}

.focus-slider {
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  border-radius: 2px;
  background: var(--bg-subtle);
  outline: none;
}

.focus-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--primary);
  cursor: pointer;
  border: 2px solid var(--primary-light);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.slider-marks {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  padding: 0 2px;
}

.mark {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--border);
  transition: background 0.2s;
}

.mark.active {
  background: var(--primary);
}

.fine-slider {
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  border-radius: 2px;
  background: var(--bg-subtle);
  outline: none;
}

.fine-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--teal);
  cursor: pointer;
  border: 2px solid var(--teal-light);
}

.fine-value {
  font-size: 0.7rem;
  color: var(--text-muted);
  display: block;
  text-align: right;
  margin-top: 2px;
}

.objective-selector {
  display: flex;
  gap: 6px;
}

.obj-btn {
  flex: 1;
  padding: 10px 8px;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  border: 1.5px solid var(--border-light);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transition: all 0.25s var(--ease-smooth);
  cursor: pointer;
}

.obj-btn.active {
  background: var(--primary);
  border-color: var(--primary-light);
  box-shadow: 0 0 12px rgba(30, 74, 127, 0.2);
}

.obj-mag {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text);
}

.obj-btn.active .obj-mag {
  color: #fff;
}

.obj-label {
  font-size: 0.6rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.obj-btn.active .obj-label {
  color: rgba(255, 255, 255, 0.7);
}

/* ========== CHECKLIST ========== */

.checklist-hint {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 12px;
  line-height: 1.5;
}

.checklist-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
  cursor: pointer;
  transition: all 0.25s var(--ease-smooth);
}

.check-item.identified {
  background: var(--success-bg);
  border-color: var(--success);
  opacity: 0.7;
  cursor: default;
}

.check-item.visible {
  background: var(--primary-50);
  border-color: var(--accent);
  animation: pulse 1.5s ease infinite;
}

.check-item.locked {
  opacity: 0.5;
}

.check-item:hover:not(.identified) {
  border-color: var(--primary-light);
}

.check-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.check-item.identified .check-icon {
  background: var(--success);
  color: #fff;
}

.check-item.visible .check-icon {
  background: var(--accent);
  color: #fff;
  animation: pulse 1.5s ease infinite;
}

.check-item.locked .check-icon {
  background: var(--bg-subtle);
  color: var(--text-muted);
  border: 1px solid var(--border);
}

.check-name {
  flex: 1;
  font-size: 0.85rem;
  font-weight: 500;
}

.check-range {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-family: monospace;
}

/* ========== FEEDBACK ========== */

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

@media (max-width: 800px) {
  .lab-layout {
    grid-template-columns: 1fr;
  }

  .controls-panel {
    order: -1;
  }

  .viewport-ring {
    width: 240px;
    height: 240px;
    padding: 12px;
  }

  .reading-card {
    padding: 16px;
  }
}
</style>
