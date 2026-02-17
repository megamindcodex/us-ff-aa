<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useFraudStore } from '@/stores/fraud'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'

const store = useFraudStore()
const route = useRoute()

const searchId = ref('')
const searchError = ref('')
const hasSearched = ref(false)

const caseSteps = [
  'Submitted',
  'Under Preliminary Review',
  'Investigation in Progress',
  'Asset Tracing',
  'Recovery Action Initiated',
  'Case Closed',
]

const currentStepIndex = computed(() => {
  if (!store.currentCase) return -1
  return caseSteps.indexOf(store.currentCase.status)
})

function handleSearch() {
  if (!searchId.value) {
    searchError.value = 'Please enter a Case ID'
    return
  }
  searchError.value = ''
  hasSearched.value = true
  store.findCase(searchId.value)
}

onMounted(() => {
  if (route.query.newCase) {
    searchId.value = route.query.newCase
    handleSearch()
  }
})
</script>

<template>
  <div class="track-view">
    <div class="search-section">
      <h1>Track Case Status</h1>
      <p class="subtitle">
        Enter your unique Case ID to view the current status of your investigation.
      </p>

      <div class="search-box">
        <BaseInput
          id="caseSearch"
          label=""
          placeholder="Enter Case ID (e.g., NDA-2026-XXXX)"
          v-model="searchId"
          :error="searchError"
        />
        <BaseButton @click="handleSearch" :is-loading="store.loading">Search Report</BaseButton>
      </div>
    </div>

    <div v-if="store.currentCase" class="case-details">
      <div class="case-header">
        <div class="case-id">Case #{{ store.currentCase.id }}</div>
        <StatusBadge :status="store.currentCase.status" />
      </div>

      <div class="timeline-container">
        <h3>Investigation Timeline</h3>
        <div class="timeline">
          <div
            v-for="(step, index) in caseSteps"
            :key="step"
            class="timeline-step"
            :class="{
              'is-completed': index <= currentStepIndex,
              'is-current': index === currentStepIndex,
            }"
          >
            <div class="step-marker"></div>
            <div class="step-label">{{ step }}</div>
          </div>
        </div>
      </div>

      <div class="details-grid">
        <div class="detail-item">
          <label>Date Submitted</label>
          <div class="value">
            {{ new Date(store.currentCase.submittedAt).toLocaleDateString() }}
          </div>
        </div>
        <div class="detail-item">
          <label>Fraud Type</label>
          <div class="value">{{ store.currentCase.fraudType }}</div>
        </div>
        <div class="detail-item">
          <label>Est. Loss</label>
          <div class="value">${{ store.currentCase.amountLost }}</div>
        </div>
        <div class="detail-item">
          <label>Assigned Unit</label>
          <div class="value">Digital Forensics Unit A</div>
        </div>
      </div>
    </div>

    <div v-else-if="hasSearched && !store.loading" class="no-results">
      <div class="alert-box">
        <h3>Record Not Found</h3>
        <p>
          No active investigation found with ID: <strong>{{ searchId }}</strong>
        </p>
        <p>Please verify the Case ID or contact support if you believe this is an error.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.track-view {
  max-width: 800px;
  margin: 0 auto;
}

.search-section {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.subtitle {
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-lg);
}

.search-box {
  display: flex;
  gap: var(--spacing-sm);
  max-width: 500px;
  margin: 0 auto;
  align-items: flex-start;
}

.case-details {
  background-color: white;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.case-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-gray-200);
}

.case-id {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-navy-dark);
}

.timeline-container {
  margin-bottom: var(--spacing-xl);
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-top: var(--spacing-md);
  border-left: 2px solid var(--color-gray-200);
  margin-left: 1rem;
  padding-left: 2rem;
}

.timeline-step {
  position: relative;
  padding-bottom: var(--spacing-lg);
}

.timeline-step:last-child {
  border-left: none;
  padding-bottom: 0;
}

.step-marker {
  position: absolute;
  left: -2.6rem;
  top: 0;
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 50%;
  background-color: white;
  border: 3px solid var(--color-gray-300);
  z-index: 10;
}

.is-completed .step-marker {
  background-color: var(--color-navy-light);
  border-color: var(--color-navy-light);
}

.is-current .step-marker {
  background-color: white;
  border-color: var(--color-accent-gold);
  box-shadow: 0 0 0 4px rgba(197, 160, 101, 0.2);
}

.step-label {
  font-weight: 500;
  color: var(--color-gray-600);
  transform: translateY(-2px);
}

.is-completed .step-label {
  color: var(--color-navy-dark);
}

.is-current .step-label {
  font-weight: 700;
  color: var(--color-navy-dark);
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-md);
  background-color: var(--color-gray-50);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
}

.detail-item label {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--color-gray-600);
  margin-bottom: 0.25rem;
}

.detail-item .value {
  font-weight: 600;
  color: var(--color-navy-dark);
}

.no-results {
  margin-top: var(--spacing-xl);
  display: flex;
  justify-content: center;
}

.alert-box {
  background-color: #fff5f5;
  border: 1px solid #feb2b2;
  border-left: 4px solid var(--color-accent-red);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--border-radius-md);
  max-width: 500px;
}

.alert-box h3 {
  color: var(--color-accent-red);
  font-size: 1.1rem;
  margin-bottom: var(--spacing-sm);
}

@media (max-width: 600px) {
  .search-box {
    flex-direction: column;
  }
}
</style>
