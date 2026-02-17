<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useFraudStore } from '@/stores/fraud'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()
const store = useFraudStore()

const formData = reactive({
  fullName: '',
  email: '',
  phone: '',
  fraudType: '',
  amountLost: '',
  dateOfIncident: '',
  description: '',
  walletAddress: '',
  evidence: null,
})

const errors = reactive({})

const fraudTypes = [
  'Cryptocurrency Investment Scam',
  'Real Estate Wire Fraud',
  'Tax Refund Impersonation',
  'Romance & Social Engineering',
  'Business Email Compromise (BEC)',
  'Online Marketplace Fraud',
  'Other Digital Asset Theft',
]

function validate() {
  let isValid = true
  errors.fullName = ''
  errors.email = ''
  errors.fraudType = ''
  errors.amountLost = ''
  errors.dateOfIncident = ''
  errors.description = ''

  if (!formData.fullName) {
    errors.fullName = 'Full Name is required'
    isValid = false
  }

  if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
    errors.email = 'Valid Email Address is required'
    isValid = false
  }

  if (!formData.fraudType) {
    errors.fraudType = 'Please select a fraud category'
    isValid = false
  }

  if (!formData.amountLost) {
    errors.amountLost = 'Estimated amount is required'
    isValid = false
  }

  if (!formData.dateOfIncident) {
    errors.dateOfIncident = 'Date of incident is required'
    isValid = false
  }

  if (!formData.description) {
    errors.description = 'Please provide a description of the incident'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validate()) return

  try {
    const caseId = await store.submitReport({ ...formData })
    // Redirect to track page
    router.push({ name: 'track', query: { newCase: caseId } })
  } catch (e) {
    console.error('Submission failed', e)
  }
}

function handleFileUpload(event) {
  // Mock file upload
  const file = event.target.files[0]
  if (file) {
    formData.evidence = file.name
  }
}
</script>

<template>
  <div class="report-view">
    <div class="form-header">
      <h1>File a Fraud Report</h1>
      <p>Secure submission channel for digital asset and financial fraud incidents.</p>
    </div>

    <div class="form-container">
      <form @submit.prevent="handleSubmit">
        <div class="form-section">
          <h2>Victim Contact Information</h2>
          <div class="form-row">
            <BaseInput
              id="fullName"
              label="Full Legal Name"
              v-model="formData.fullName"
              :error="errors.fullName"
              required
            />
            <BaseInput
              id="email"
              label="Email Address"
              type="email"
              v-model="formData.email"
              :error="errors.email"
              required
            />
          </div>
          <BaseInput
            id="phone"
            label="Phone Number"
            type="tel"
            v-model="formData.phone"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div class="form-section">
          <h2>Incident Details</h2>
          <div class="form-row">
            <BaseSelect
              id="fraudType"
              label="Type of Fraud or Scam"
              :options="fraudTypes"
              v-model="formData.fraudType"
              :error="errors.fraudType"
              required
            />
            <BaseInput
              id="amountLost"
              label="Estimated Loss Amount (USD)"
              type="number"
              v-model="formData.amountLost"
              :error="errors.amountLost"
              placeholder="0.00"
              required
            />
          </div>

          <div class="form-row">
            <BaseInput
              id="dateIncident"
              label="Date of Initial Incident"
              type="date"
              v-model="formData.dateOfIncident"
              :error="errors.dateOfIncident"
              required
            />
            <BaseInput
              id="wallet"
              label="Suspect Wallet Address / Transaction ID (Optional)"
              v-model="formData.walletAddress"
              placeholder="0x..."
            />
          </div>

          <div class="form-group">
            <label for="description" class="input-label"
              >Incident Description <span class="required">*</span></label
            >
            <textarea
              id="description"
              v-model="formData.description"
              class="base-textarea"
              :class="{ 'has-error': errors.description }"
              rows="5"
              placeholder="Please provide a detailed chronological account of the incident..."
            ></textarea>
            <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
          </div>

          <div class="form-group">
            <label for="evidence" class="input-label"
              >Upload Evidence (Screenshots, Logs, PDFs)</label
            >
            <input type="file" id="evidence" @change="handleFileUpload" class="file-input" />
            <p class="help-text">Max file size: 10MB. Mock upload only.</p>
          </div>
        </div>

        <div class="form-actions">
          <BaseButton type="submit" :is-loading="store.loading" class="submit-btn">
            Submit Official Report
          </BaseButton>
          <p class="submission-note">
            By submitting this report, you certify that the information provided is true and
            accurate to the best of your knowledge.
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.report-view {
  max-width: 900px;
  margin: 0 auto;
}

.form-header {
  margin-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-gray-200);
  padding-bottom: var(--spacing-md);
}

.form-container {
  background-color: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
}

.form-section {
  margin-bottom: var(--spacing-xl);
}

.form-section h2 {
  font-size: 1.25rem;
  color: var(--color-navy-medium);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-xs);
  border-bottom: 2px solid var(--color-gray-100);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group {
  margin-bottom: var(--spacing-md);
  display: flex;
  flex-direction: column;
}

.input-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-navy-dark);
  margin-bottom: var(--spacing-xs);
}

.required {
  color: var(--color-accent-red);
}

.base-textarea {
  padding: 0.75rem;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius-md);
  font-family: inherit;
  font-size: 1rem;
  resize: vertical;
}

.base-textarea:focus {
  outline: none;
  border-color: var(--color-navy-light);
  box-shadow: 0 0 0 3px rgba(42, 71, 122, 0.1);
}

.base-textarea.has-error {
  border-color: var(--color-accent-red);
}

.error-message {
  font-size: 0.85rem;
  color: var(--color-accent-red);
  margin-top: var(--spacing-xs);
}

.file-input {
  border: 1px dashed var(--color-gray-300);
  padding: var(--spacing-md);
  background-color: var(--color-gray-50);
  border-radius: var(--border-radius-md);
  width: 100%;
}

.help-text {
  font-size: 0.85rem;
  color: var(--color-gray-600);
  margin-top: var(--spacing-xs);
}

.form-actions {
  margin-top: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.submit-btn {
  min-width: 200px;
}

.submission-note {
  font-size: 0.8rem;
  color: var(--color-gray-600);
  margin-top: var(--spacing-md);
  text-align: right;
  max-width: 400px;
}
</style>
