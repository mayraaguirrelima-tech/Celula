<template>
  <div class="home">
    <section class="hero">
      <div class="hero-bg-shapes" aria-hidden="true">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-left">
          <div class="shields-row">
            <img src="/escudo1.jpeg" alt="Escudo 1" class="shield-img" />
            <img src="/escudo2.jpeg" alt="Escudo 2" class="shield-img" />
          </div>
          <div class="institution-info">
            <span class="inst-name">{{ institution.name }}</span>
            <span class="inst-subtitle">{{ institution.subtitle }}</span>
            <span class="inst-unit">{{ institution.unit }}</span>
          </div>
        </div>
        <div class="hero-right">
          <span class="hero-tag">Plataforma Educativa Interactiva</span>
          <h1>{{ institution.projectTitle }}</h1>
          <p class="hero-subtitle">{{ institution.projectSubtitle }}</p>
          <div class="progress-card">
            <div class="progress-header">
              <span class="progress-label">Progreso del estudiante</span>
              <span class="progress-text">{{ completedCount }} de {{ modules.length }} módulos</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
            </div>
            <span class="progress-percent">{{ progressPercent }}% completado</span>
          </div>
          <div class="author-row">
            <img src="/autor.jpeg" alt="Autor" class="author-img" />
            <div class="author-text">
              <span>Elaborado por</span>
              <strong>{{ institution.author }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="modules-section">
      <div class="section-header">
        <h2>Módulos de aprendizaje</h2>
        <p>Selecciona un tema para acceder a la actividad interactiva correspondiente.</p>
      </div>

      <div class="modules-grid">
        <button
          v-for="(mod, index) in modules"
          :key="mod.id"
          class="module-card"
          :style="{ '--card-accent': mod.color, '--delay': index * 0.06 + 's' }"
          @click="$emit('select', mod.id)"
        >
          <div class="card-inner">
            <div class="card-top">
              <span class="card-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <span v-if="completed.includes(mod.id)" class="completed-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                Completado
              </span>
            </div>
            <div class="card-icon-wrap">{{ mod.emoji }}</div>
            <h3>{{ mod.title }}</h3>
            <p>{{ mod.subtitle }}</p>
            <div class="card-footer">
              <span class="card-action">Iniciar →</span>
              <span class="card-accent-dot"></span>
            </div>
          </div>
        </button>
      </div>
    </section>
  </div>
</template>

<script>
import { modules } from '../data/modules'
import { institution } from '../data/institution'

export default {
  name: 'HomeScreen',
  props: {
    completed: {
      type: Array,
      default: () => []
    }
  },
  emits: ['select'],
  data() {
    return { modules, institution }
  },
  computed: {
    completedCount() {
      return this.completed.length
    },
    progressPercent() {
      return Math.round((this.completedCount / this.modules.length) * 100)
    }
  }
}
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 48px;
}

.hero {
  background: linear-gradient(160deg, var(--hero-start) 0%, var(--hero-mid) 55%, var(--hero-end) 100%);
  color: #fff;
  padding: 56px 24px 64px;
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  box-shadow: var(--shadow-lg);
}

.hero-bg-shapes {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.18;
}

.blob-1 {
  width: 420px;
  height: 420px;
  background: rgba(255, 255, 255, 0.16);
  top: -110px;
  right: -100px;
}

.blob-2 {
  width: 320px;
  height: 320px;
  background: rgba(45, 155, 203, 0.28);
  bottom: -130px;
  left: -80px;
}

.blob-3 {
  width: 250px;
  height: 250px;
  background: rgba(201, 162, 39, 0.18);
  top: 45%;
  left: 62%;
  transform: translate(-50%, -50%);
}

.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 36px;
  align-items: center;
}

.hero-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  min-width: 160px;
}

.shields-row {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.shield-img {
  width: 72px;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s var(--ease-spring);
}

.shield-img:hover {
  transform: scale(1.08);
}

.institution-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
}

.inst-name {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--gold-light);
  text-align: center;
  line-height: 1.3;
}

.inst-subtitle {
  font-size: 0.72rem;
  font-weight: 600;
  opacity: 0.85;
  text-align: center;
  line-height: 1.3;
}

.inst-unit {
  font-size: 0.68rem;
  opacity: 0.7;
  text-align: center;
  line-height: 1.3;
  margin-top: 2px;
}

.hero-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-light);
  background: var(--surface-glass-soft);
  border: 1px solid var(--surface-muted);
  padding: 8px 18px;
  border-radius: 999px;
  backdrop-filter: blur(8px);
  width: fit-content;
}

.hero-right h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 700;
  line-height: 1.08;
}

.hero-subtitle {
  font-size: clamp(0.9rem, 1.5vw, 1.1rem);
  opacity: 0.9;
  line-height: 1.75;
}

.progress-card {
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--surface-muted);
  border-radius: var(--radius);
  padding: 22px 26px;
  text-align: left;
  transition: transform 0.3s var(--ease-spring), box-shadow 0.3s var(--ease-smooth);
}

.progress-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
}

.progress-label {
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0.9;
}

.progress-text {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--gold-light);
}

.progress-bar {
  height: 10px;
  background: var(--surface-glass-soft);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--gold), var(--gold-light));
  border-radius: inherit;
  transition: width 0.8s var(--ease-smooth);
}

.progress-percent {
  font-size: 0.8rem;
  opacity: 0.82;
}

.author-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
}

.author-img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--surface-glass-strong);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.author-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.author-text span {
  font-size: 0.78rem;
  opacity: 0.75;
}

.author-text strong {
  font-size: 0.9rem;
  color: var(--gold-light);
  font-weight: 700;
}

.modules-section {
  padding: 48px 0 24px;
}

.section-header {
  text-align: center;
  margin-bottom: 36px;
}

.section-header h2 {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3vw, 2rem);
  color: var(--text);
  margin-bottom: 10px;
}

.section-header p {
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.8;
  max-width: 730px;
  margin: 0 auto;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 28px;
}

.module-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 0;
  text-align: left;
  color: var(--text);
  box-shadow: var(--shadow);
  overflow: hidden;
  animation: fadeUp 0.5s var(--ease-smooth) both;
  animation-delay: var(--delay);
  transition: transform 0.4s var(--ease-spring), box-shadow 0.4s var(--ease-smooth), border-color 0.3s var(--ease-smooth);
  cursor: pointer;
}

.module-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--card-accent), color-mix(in srgb, var(--card-accent) 60%, var(--gold)));
  z-index: 2;
  transition: height 0.3s var(--ease-smooth);
}

.module-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(160deg, transparent 40%, color-mix(in srgb, var(--card-accent) 4%, transparent) 100%);
  pointer-events: none;
  transition: opacity 0.4s var(--ease-smooth);
  opacity: 0;
}

.module-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 48px rgba(12, 35, 64, 0.18), 0 0 0 1px color-mix(in srgb, var(--card-accent) 20%, transparent);
  border-color: color-mix(in srgb, var(--card-accent) 25%, var(--border));
}

.module-card:hover::before {
  height: 5px;
}

.module-card:hover::after {
  opacity: 1;
}

.card-inner {
  padding: 28px 24px 24px;
  position: relative;
  z-index: 1;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-number {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-light);
  background: var(--bg-subtle);
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-light);
  letter-spacing: 0.04em;
}

.completed-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--success);
  background: var(--success-bg);
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--success) 20%, transparent);
}

.card-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  font-size: 2rem;
  margin-bottom: 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--card-accent) 15%, var(--bg-card)), color-mix(in srgb, var(--card-accent) 6%, var(--bg-card)));
  border: 1px solid color-mix(in srgb, var(--card-accent) 12%, var(--border-light));
  transition: transform 0.4s var(--ease-spring), box-shadow 0.4s var(--ease-smooth), background 0.4s var(--ease-smooth);
  position: relative;
  overflow: hidden;
}

.card-icon-wrap::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--card-accent) 8%, transparent), transparent 60%);
  pointer-events: none;
}

.module-card:hover .card-icon-wrap {
  transform: scale(1.1) rotate(-5deg);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--card-accent) 20%, transparent);
  background: linear-gradient(135deg, color-mix(in srgb, var(--card-accent) 22%, var(--bg-card)), color-mix(in srgb, var(--card-accent) 8%, var(--bg-card)));
}

.module-card h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  margin-bottom: 8px;
  transition: color 0.3s var(--ease-smooth);
}

.module-card:hover h3 {
  color: var(--card-accent);
}

.module-card p {
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 20px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
}

.card-action {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
  transition: color 0.3s var(--ease-smooth), gap 0.3s var(--ease-smooth);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.module-card:hover .card-action {
  color: var(--card-accent);
  gap: 12px;
}

.card-accent-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--card-accent);
  opacity: 0.4;
  transition: opacity 0.3s var(--ease-smooth), transform 0.3s var(--ease-spring);
}

.module-card:hover .card-accent-dot {
  opacity: 1;
  transform: scale(1.3);
}

@media (max-width: 700px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .hero-left {
    flex-direction: row;
    gap: 14px;
  }

  .shield-img {
    width: 56px;
  }

  .institution-info {
    text-align: left;
    align-items: flex-start;
  }

  .hero-right h1 {
    font-size: clamp(1.5rem, 5vw, 2rem);
  }

  .hero-tag {
    font-size: 0.65rem;
    padding: 6px 14px;
  }
}
</style>
