<script setup>
import { RouterView } from 'vue-router'
import TheHeader from './components/layout/TheHeader.vue'
import TheSidebar from './components/layout/TheSidebar.vue'
import { useFraudStore } from './stores/fraud'

const store = useFraudStore()
</script>

<template>
  <div class="app-layout">
    <TheHeader />
    <div class="main-container">
      <TheSidebar />
      <main class="content-area" :class="{ 'sidebar-closed': !store.isDrawerOpen }">
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-container {
  display: flex;
  flex: 1;
  padding-top: 64px; /* Header height */
}

.content-area {
  flex: 1;
  background-color: var(--color-gray-50);
  padding: var(--spacing-lg);
  margin-left: 260px; /* Sidebar width */
  transition: margin-left 0.3s ease;
  min-height: calc(100vh - 64px);
  overflow-x: hidden;
}

.content-area.sidebar-closed {
  margin-left: 0;
}

/* Transition classes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .content-area {
    margin-left: 0;
    padding: var(--spacing-md);
  }
}
</style>
