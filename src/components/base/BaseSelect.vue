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
  options: {
    type: Array,
    required: true,
    // Expects array of objects { label: 'String', value: 'any' } or simple strings
  },
  placeholder: {
    type: String,
    default: 'Select an option',
  },
  required: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="base-select-wrapper">
    <label :for="id" class="select-label">
      {{ label }} <span v-if="required" class="required">*</span>
    </label>
    <div class="select-container">
      <select
        :id="id"
        :value="modelValue"
        class="base-select"
        @change="emit('update:modelValue', $event.target.value)"
      >
        <option value="" disabled selected>{{ placeholder }}</option>
        <option
          v-for="option in options"
          :key="option.value || option"
          :value="option.value || option"
        >
          {{ option.label || option }}
        </option>
      </select>
      <div class="select-arrow"></div>
    </div>
  </div>
</template>

<style scoped>
.base-select-wrapper {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--spacing-md);
  width: 100%;
}

.select-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-navy-dark);
  margin-bottom: var(--spacing-xs);
}

.required {
  color: var(--color-accent-red);
}

.select-container {
  position: relative;
}

.base-select {
  width: 100%;
  padding: 0.75rem;
  padding-right: 2.5rem;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius-md);
  appearance: none;
  background-color: white;
  cursor: pointer;
}

.base-select:focus {
  outline: none;
  border-color: var(--color-navy-light);
  box-shadow: 0 0 0 3px rgba(42, 71, 122, 0.1);
}

.select-arrow {
  position: absolute;
  top: 50%;
  right: 1rem;
  width: 0.6rem;
  height: 0.6rem;
  border-right: 2px solid var(--color-gray-600);
  border-bottom: 2px solid var(--color-gray-600);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
</style>
