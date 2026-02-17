<script setup>
import BaseButton from '../components/base/BaseButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function navigateToReport() {
  router.push('/report')
}

function navigateToTrack() {
  router.push('/track')
}
</script>

<template>
  <div class="home-view">
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">National Digital Asset & Fraud Recovery Bureau</h1>
        <p class="hero-subtitle">
          Official portal for reporting, tracking, and analyzing digital financial crimes.
        </p>
        <div class="hero-actions">
          <BaseButton @click="navigateToReport" class="action-btn">File a New Report</BaseButton>
          <BaseButton variant="outline" @click="navigateToTrack" class="action-btn"
            >Track Existing Case</BaseButton
          >
        </div>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">24/7</div>
        <div class="stat-label">System Availability</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">Active</div>
        <div class="stat-label">Monitoring Status</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">Secure</div>
        <div class="stat-label">Encryption Protocol</div>
      </div>
    </div>

    <div class="info-section">
      <div class="info-block">
        <h3>Bureau Mandate</h3>
        <p>
          The NDAFRB operates as the centralized coordinating body for digital asset fraud
          investigation, prioritizing the recovery of illicitly transferred funds through blockchain
          analysis and inter-jurisdictional cooperation.
        </p>
      </div>
      <div class="info-block">
        <h3>Jurisdictional Notice</h3>
        <p>
          While the Bureau coordinates globally, recovery actions are subject to local treaties and
          international law enforcement protocols. Submitting a report does not guarantee asset
          recovery.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-section {
  background-color: white;
  padding: var(--spacing-xxl);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--spacing-xl);
  border-left: 5px solid var(--color-navy-light);
}

.hero-title {
  color: var(--color-navy-dark);
  font-size: 2.5rem;
  margin-bottom: var(--spacing-md);
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-xl);
  max-width: 800px;
}

.hero-actions {
  display: flex;
  gap: var(--spacing-md);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.stat-card {
  background-color: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-navy-light);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  color: var(--color-gray-600);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.info-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--spacing-xl);
}

.info-block h3 {
  color: var(--color-navy-medium);
  border-bottom: 2px solid var(--color-gray-200);
  padding-bottom: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.info-block p {
  color: var(--color-gray-800);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 1.75rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
  }
}
</style>
