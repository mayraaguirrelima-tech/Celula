<template>
  <footer class="site-footer">
    <div class="footer-accent" aria-hidden="true"></div>
    <div class="footer-inner">
      <div class="footer-brand">
        <p class="footer-institution">{{ institution.name }}</p>
        <p class="footer-sub">{{ institution.subtitle }} · {{ institution.unit }}</p>
      </div>
      <div class="footer-meta">
        <p><strong>Autora:</strong> {{ institution.author }}</p>
        <p><strong>Área:</strong> Ciencias Naturales — Biología Celular</p>
        <p class="footer-copy">© {{ institution.year }} · Plataforma educativa interactiva</p>
      </div>
    </div>
  </footer>
</template>

<script>
import { institution } from '../../data/institution'

export default {
  name: 'AppFooter',
  data() {
    return { institution }
  }
}
</script>

<style scoped>
.site-footer {
  background: var(--primary-dark);
  color: var(--text);
  margin-top: auto;
  position: relative;
}

.footer-accent {
  height: 3px;
  background: linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold));
  background-size: 200% 100%;
  animation: shimmer 4s ease-in-out infinite;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (min-width: 768px) {
  .footer-inner {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 48px;
  }
}

.footer-brand {
  flex-shrink: 0;
}

.footer-institution {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  line-height: 1.4;
}

.footer-sub {
  font-size: 0.82rem;
  opacity: 0.75;
  margin-top: 6px;
}

.footer-meta p {
  font-size: 0.84rem;
  line-height: 1.7;
}

.footer-meta strong {
  color: var(--gold-light);
  font-weight: 600;
}

.footer-copy {
  margin-top: 8px;
  opacity: 0.55;
  font-size: 0.76rem !important;
}
</style>
