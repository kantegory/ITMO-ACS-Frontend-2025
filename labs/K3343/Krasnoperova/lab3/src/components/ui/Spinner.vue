<template>
  <div class="spinner-container" :class="{ 'spinner-small': size === 'small' }">
    <div class="spinner-border" role="status" :aria-label="text">
      <span class="visually-hidden">{{ text }}</span>
    </div>
    <span v-if="showText" class="ms-2">{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  text: {
    type: String,
    default: 'Загрузка...'
  },
  showText: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.spinner-container {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.spinner-small .spinner-border {
  width: 1.5rem;
  height: 1.5rem;
}

.spinner-border {
  color: var(--spinner-color);
}
</style>