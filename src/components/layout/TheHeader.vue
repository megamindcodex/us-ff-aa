<script setup>
import { useFraudStore } from '@/stores/fraud'

const store = useFraudStore()
</script>

<template>
  <header class="app-header">
    <div class="header-left">
      <button class="menu-toggle" @click="store.toggleDrawer" aria-label="Toggle navigation">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
      <div class="brand">
        <div class="logo-placeholder">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        <div class="agency-name">
          <span class="agency-title">NDAFRB</span>
          <span class="agency-subtitle">National Digital Asset & Fraud Recovery Bureau</span>
        </div>
      </div>
    </div>

    <div class="header-right">
      <div class="official-disclaimer">
        <span class="disclaimer-icon">⚠️</span>
        <span class="disclaimer-text"
          >Not an official government entity. Educational Prototype.</span
        >
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  height: 64px;
  background-color: var(--color-navy-dark);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--spacing-md);
  box-shadow: var(--shadow-md);
  z-index: 100;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.menu-toggle {
  background: none;
  border: none;
  color: white;
  padding: 0.5rem;
  border-radius: var(--border-radius-md);
}

.menu-toggle:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.logo-placeholder {
  color: var(--color-accent-gold);
}

.agency-name {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.agency-title {
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 1px;
}

.agency-subtitle {
  font-size: 0.75rem;
  opacity: 0.8;
  font-weight: 300;
}

.official-disclaimer {
  background-color: rgba(200, 200, 200, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.disclaimer-icon {
  font-size: 1rem;
}

@media (max-width: 768px) {
  .agency-subtitle {
    display: none;
  }

  .official-disclaimer {
    font-size: 0.75rem;
  }

  .disclaimer-text {
    max-width: 150px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
