<script setup></script>

<template>
  <div class="awareness-view">
    <div class="page-header">
      <h1>Scam Awareness & Prevention</h1>
      <p class="subtitle">
        Educational resources to identify, prevent, and report digital financial fraud.
      </p>
    </div>

    <div class="content-wrapper">
      <section class="topic-section">
        <h2>Common Fraud Typologies</h2>

        <div class="fraud-card">
          <h3>Cryptocurrency Investment Schemes</h3>
          <p>
            Fraudsters often use social media or dating apps to cultivate relationships ("Pig
            Butchering") before introducing victims to fake investment platforms. These platforms
            simulate high returns to encourage larger deposits before cutting off access.
          </p>
          <div class="red-flags">
            <strong>Red Flags:</strong> Guaranteed high returns, pressure to invest quickly,
            requests to communicate via encrypted messaging apps.
          </div>
        </div>

        <div class="fraud-card">
          <h3>Business Email Compromise (BEC)</h3>
          <p>
            Attackers compromise legitimate business email accounts to conduct unauthorized
            transfers of funds. They often impersonate executives or vendors requesting urgent wire
            transfers.
          </p>
          <div class="red-flags">
            <strong>Red Flags:</strong> Urgent requests for secrecy, changes in supplier payment
            details, slight variations in email addresses.
          </div>
        </div>

        <div class="fraud-card">
          <h3>Recovery Scams</h3>
          <p>
            After a fraud loss, victims are often targeted by secondary scammers claiming to be
            government officials or hackers who can "recover" lost funds for a fee.
          </p>
          <div class="red-flags">
            <strong>Red Flags:</strong>Upfront fees for recovery, use of web-based email
            (Gmail/Yahoo) for official business, guarantees of recovery.
          </div>
        </div>
      </section>

      <section class="topic-section">
        <h2>Prevention Strategy</h2>
        <ul class="prevention-list">
          <li>
            <strong>Verify Identities:</strong> Always independently verify the identity of
            individuals requesting funds, even if they appear to be known contacts.
          </li>
          <li>
            <strong>Secure Assets:</strong> Use hardware wallets for significant crypto holdings and
            enable Multi-Factor Authentication (MFA) on all exchange accounts.
          </li>
          <li>
            <strong>Skepticism:</strong> Treat unsolicited investment offers with extreme suspicion.
            If it sounds too good to be true, it is.
          </li>
        </ul>
      </section>

      <div class="disclaimer-footer">
        <h3>Institutional Disclaimer</h3>
        <p>
          This portal is for reporting and educational purposes only. Asset recovery outcomes vary
          based on investigative findings and jurisdictional limitations. The NDAFRB cannot
          guarantee the recovery of lost assets.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.awareness-view {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-gray-200);
  padding-bottom: var(--spacing-md);
}

.subtitle {
  color: var(--color-gray-600);
  max-width: 700px;
}

.content-wrapper {
  background-color: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
}

.topic-section {
  margin-bottom: var(--spacing-xl);
}

.topic-section h2 {
  color: var(--color-navy-dark);
  border-left: 4px solid var(--color-accent-gold);
  padding-left: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.fraud-card {
  background-color: var(--color-gray-50);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
  margin-bottom: var(--spacing-md);
  border: 1px solid var(--color-gray-200);
}

.fraud-card h3 {
  color: var(--color-navy-medium);
  font-size: 1.1rem;
  margin-bottom: var(--spacing-sm);
}

.red-flags {
  margin-top: var(--spacing-md);
  font-size: 0.9rem;
  color: var(--color-accent-red);
  background-color: rgba(255, 255, 255, 0.5);
  padding: var(--spacing-sm);
  border-radius: 4px;
}

.prevention-list {
  list-style: none;
  padding: 0;
}

.prevention-list li {
  margin-bottom: var(--spacing-md);
  padding-left: 1.5rem;
  position: relative;
}

.prevention-list li::before {
  content: '✓';
  color: var(--color-navy-light);
  font-weight: bold;
  position: absolute;
  left: 0;
}

.disclaimer-footer {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-gray-200);
}

.disclaimer-footer h3 {
  font-size: 1rem;
  color: var(--color-gray-600);
  text-transform: uppercase;
  margin-bottom: var(--spacing-sm);
}

.disclaimer-footer p {
  font-size: 0.9rem;
  color: var(--color-gray-600);
}
</style>
