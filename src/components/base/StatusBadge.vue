<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const statusClass = computed(() => {
  const map = {
    Submitted: 'status-submitted',
    'Under Preliminary Review': 'status-review',
    'Investigation in Progress': 'status-investigation',
    'Asset Tracing': 'status-tracing',
    'Recovery Action Initiated': 'status-action',
    'Case Closed': 'status-closed',
  }
  return map[props.status] || 'status-default'
})
</script>

<template>
  <span class="status-badge" :class="statusClass">
    {{ status }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-submitted {
  background-color: #e3f2fd;
  color: #0d47a1;
}

.status-review {
  background-color: #fff3e0;
  color: #e65100;
}

.status-investigation {
  background-color: #e8f5e9;
  color: #1b5e20;
}

.status-tracing {
  background-color: #f3e5f5;
  color: #4a148c;
}

.status-action {
  background-color: #ffebee;
  color: #b71c1c;
}

.status-closed {
  background-color: var(--color-gray-200);
  color: var(--color-gray-600);
}

.status-default {
  background-color: var(--color-gray-100);
  color: var(--color-gray-800);
}
</style>
