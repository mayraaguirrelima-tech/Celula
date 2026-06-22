<template>
  <header class="site-header">
    <div class="header-top">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-emblem" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2"/>
              <path d="M32 10 L32 54 M10 32 L54 32" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
              <circle cx="32" cy="32" r="10" fill="currentColor" opacity="0.15"/>
              <circle cx="32" cy="32" r="5" fill="currentColor"/>
            </svg>
          </div>
          <div class="brand-text">
            <p class="institution-name">{{ institution.name }}</p>
            <p class="institution-sub">{{ institution.subtitle }}</p>
            <p class="institution-unit">{{ institution.unit }}</p>
          </div>
        </div>
        <div class="author-badge">
          <span class="author-label">Elaborado por</span>
          <span class="author-name">{{ institution.author }}</span>
        </div>
      </div>
    </div>

    <div v-if="showNav" class="header-nav">
      <div class="header-inner nav-inner">
        <button class="nav-back" @click="$emit('back')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Volver al inicio
        </button>
        <span v-if="moduleTitle" class="nav-module">{{ moduleTitle }}</span>
      </div>
    </div>
  </header>
</template>

<script>
import { institution } from '../../data/institution'

export default {
  name: 'AppHeader',
  props: {
    showNav: { type: Boolean, default: false },
    moduleTitle: { type: String, default: '' }
  },
  emits: ['back'],
  data() {
    return { institution }
  }
}
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 200;
  box-shadow: var(--shadow-header);
}

.header-top {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 55%, var(--primary-light) 100%);
  color: #fff;
  position: relative;
}

.header-top::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold));
  background-size: 200% 100%;
  animation: shimmer 4s ease-in-out infinite;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 20px;
}

.brand-emblem {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  color: var(--gold-light);
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 10px;
  transition: transform 0.4s var(--ease-spring);
}

.brand:hover .brand-emblem {
  transform: rotate(15deg) scale(1.05);
}

.brand-emblem svg {
  width: 100%;
  height: 100%;
}

.institution-name {
  font-family: var(--font-display);
  font-size: clamp(0.85rem, 2.2vw, 1.05rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.35;
  text-transform: uppercase;
}

.institution-sub {
  font-family: var(--font-display);
  font-size: clamp(0.95rem, 2.5vw, 1.15rem);
  font-weight: 600;
  color: var(--gold-light);
  margin-top: 2px;
}

.institution-unit {
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
  margin-top: 4px;
}

.author-badge {
  display: none;
  text-align: right;
  padding: 10px 16px;
  background: var(--surface-glass-soft);
  border: 1px solid var(--surface-muted);
  border-radius: var(--radius-sm);
  transition: background 0.2s var(--ease-smooth);
}

.author-badge:hover {
  background: var(--surface-glass-strong);
}

@media (min-width: 768px) {
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .author-badge {
    display: block;
    flex-shrink: 0;
  }
}

.author-label {
  display: block;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.7;
  margin-bottom: 2px;
}

.author-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--gold-light);
}

.header-nav {
  background: var(--surface-nav);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 12px;
  padding-bottom: 12px;
}

.nav-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: none;
  color: var(--primary);
  font-size: 0.9rem;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  transition: background 0.2s var(--ease-smooth), transform 0.2s var(--ease-smooth);
}

.nav-back:hover {
  background: var(--primary-50);
  transform: translateX(-2px);
}

.nav-module {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  text-align: right;
}
</style>
