<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary', // primary, secondary, danger
    validator: (value) => ['primary', 'secondary', 'danger', 'outline'].includes(value),
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    :class="['base-button', `variant-${variant}`]"
    :type="type"
    :disabled="disabled || isLoading"
    @click="emit('click', $event)"
  >
    <span v-if="isLoading" class="loader"></span>
    <slot v-else></slot>
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  border-radius: var(--border-radius-md);
  border: 1px solid transparent;
  transition: all 0.2s ease;
  min-width: 120px;
}

.base-button:focus-visible {
  outline: 2px solid var(--color-accent-blue);
  outline-offset: 2px;
}

.base-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Variants */
.variant-primary {
  background-color: var(--color-navy-light);
  color: white;
}

.variant-primary:hover:not(:disabled) {
  background-color: var(--color-navy-medium);
}

.variant-secondary {
  background-color: var(--color-gray-200);
  color: var(--color-navy-dark);
}

.variant-secondary:hover:not(:disabled) {
  background-color: var(--color-gray-300);
}

.variant-danger {
  background-color: var(--color-accent-red);
  color: white;
}

.variant-danger:hover:not(:disabled) {
  background-color: #6b1818;
}

.variant-outline {
  background-color: transparent;
  border-color: var(--color-navy-light);
  color: var(--color-navy-light);
}

.variant-outline:hover:not(:disabled) {
  background-color: var(--color-navy-light);
  color: white;
}

/* Loader */
.loader {
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
