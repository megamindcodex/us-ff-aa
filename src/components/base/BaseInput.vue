<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  required: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="base-input-wrapper">
    <label :for="id" class="input-label">
      {{ label }} <span v-if="required" class="required">*</span>
    </label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      class="base-input"
      :class="{ 'has-error': error }"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <span v-if="error" class="error-message">{{ error }}</span>
  </div>
</template>

<style scoped>
.base-input-wrapper {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--spacing-md);
  width: 100%;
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

.base-input {
  padding: 0.75rem;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius-md);
  transition: border-color 0.2s;
  background-color: white;
}

.base-input:focus {
  outline: none;
  border-color: var(--color-navy-light);
  box-shadow: 0 0 0 3px rgba(42, 71, 122, 0.1);
}

.base-input.has-error {
  border-color: var(--color-accent-red);
}

.error-message {
  font-size: 0.85rem;
  color: var(--color-accent-red);
  margin-top: var(--spacing-xs);
}
</style>
