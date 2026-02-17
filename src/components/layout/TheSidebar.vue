<script setup>
import { useFraudStore } from '@/stores/fraud'
import { RouterLink } from 'vue-router'

const store = useFraudStore()
</script>

<template>
  <aside class="sidebar" :class="{ 'is-closed': !store.isDrawerOpen }">
    <nav class="sidebar-nav">
      <ul>
        <li>
          <RouterLink to="/" active-class="active">
            <span class="icon">🏠</span>
            <span class="label">Dashboard</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/report" active-class="active">
            <span class="icon">📝</span>
            <span class="label">Report Fraud</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/track" active-class="active">
            <span class="icon">🔍</span>
            <span class="label">Track Case</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/awareness" active-class="active">
            <span class="icon">🛡️</span>
            <span class="label">Scam Awareness</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/about" active-class="active">
            <span class="icon">ℹ️</span>
            <span class="label">About Bureau</span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <div class="sidebar-footer">
      <small>&copy; 2026 NDAFRB</small>
      <small>Authorized Use Only</small>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 260px;
  background-color: white;
  border-right: 1px solid var(--color-gray-200);
  display: flex;
  flex-direction: column;
  transition:
    width 0.3s ease,
    transform 0.3s ease;
  height: calc(100vh - 64px);
  position: fixed;
  top: 64px;
  left: 0;
  z-index: 90;
}

.sidebar.is-closed {
  width: 0;
  overflow: hidden;
  border-right: none;
}

.sidebar-nav {
  flex: 1;
  padding: var(--spacing-md) 0;
  overflow-y: auto;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  margin-bottom: 2px;
}

a {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  color: var(--color-gray-600);
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

a:hover {
  background-color: var(--color-gray-50);
  color: var(--color-navy-dark);
}

a.active {
  background-color: #f0f4f8;
  color: var(--color-navy-dark);
  border-left-color: var(--color-navy-light);
  font-weight: 600;
}

.icon {
  margin-right: 1rem;
  font-size: 1.2rem;
  min-width: 24px;
  text-align: center;
}

.label {
  white-space: nowrap;
}

.sidebar-footer {
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-gray-200);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: var(--color-gray-600);
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    height: calc(100vh - 64px);
    width: 260px;
    transform: translateX(0);
  }

  .sidebar.is-closed {
    transform: translateX(-100%);
    width: 260px; /* Keep width, translate instead */
  }
}
</style>
