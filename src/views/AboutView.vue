<script setup></script>

<template>
  <div class="about-view">
    <div class="page-header">
      <h1>About the Bureau</h1>
    </div>

    <div class="content-block">
      <div class="mission-statement">
        <h2>Mission Statement</h2>
        <p>
          The National Digital Asset & Fraud Recovery Bureau (NDAFRB) is a specialized interagency
          task force focused on digital financial crime analysis, blockchain asset tracing, and
          cross-border fraud coordination.
        </p>
      </div>

      <div class="columns">
        <div class="column">
          <h3>Operational Mandate</h3>
          <p>
            Established to address the growing threat of sophisticated digital financial crimes, the
            NDAFRB serves as a central clearinghouse for fraud reports. We leverage advanced
            blockchain analytics to trace illicit fund movements across jurisdictions.
          </p>
        </div>
        <div class="column">
          <h3>Interagency Cooperation</h3>
          <p>We work in close coordination with:</p>
          <ul>
            <li>Federal Financial Institutions</li>
            <li>International Regulatory Bodies</li>
            <li>Cybercrime Enforcement Units</li>
            <li>Private Sector Blockchain Analytics Firms</li>
          </ul>
        </div>
      </div>

      <div class="leadership-section">
        <h3>Leadership</h3>
        <p>
          The Bureau is led by a Director appointed by the Oversight Committee on Digital Finance,
          ensuring accountability and adherence to privacy standards.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-view {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-gray-200);
  padding-bottom: var(--spacing-md);
}

.content-block {
  background-color: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
}

.mission-statement {
  background-color: var(--color-navy-dark);
  color: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-md);
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.mission-statement h2 {
  color: var(--color-accent-gold);
  margin-bottom: var(--spacing-md);
  font-family: var(--font-family-serif);
}

.mission-statement p {
  font-size: 1.2rem;
  line-height: 1.6;
}

.columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

@media (max-width: 768px) {
  .columns {
    grid-template-columns: 1fr;
  }
}

.column h3 {
  color: var(--color-navy-medium);
  border-bottom: 2px solid var(--color-gray-200);
  padding-bottom: var(--spacing-sm);
}

ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}

.leadership-section {
  background-color: var(--color-gray-50);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
  border-left: 4px solid var(--color-navy-light);
}
</style>
