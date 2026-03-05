<template>
  <button 
    class="theme-toggle-btn btn-icon" 
    @click="toggleTheme" 
    :aria-label="`Переключить на ${currentTheme === THEMES.LIGHT ? 'тёмную' : 'светлую'} тему`"
  >
    <svg class="icon" aria-hidden="true">
      <use :href="`/images/sprite.svg#${currentTheme === THEMES.LIGHT ? 'icon-sun' : 'icon-moon'}`"></use>
    </svg>
    <span>{{ currentTheme === THEMES.LIGHT ? 'Светлая' : 'Тёмная' }}</span>
  </button>
</template>

<script setup>
import { useTheme } from '../../composables/useTheme'

const { currentTheme, THEMES, toggleTheme } = useTheme()
</script>

<style scoped>
.theme-toggle-btn {
  background: var(--card-bg);
  border: 2px solid var(--accent-green);
  border-radius: 30px;
  padding: 0.3rem 1rem;
  color: var(--text-dark);
  font-size: 0.9rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: background var(--transition-duration) ease,
              color var(--transition-duration) ease,
              border-color var(--transition-duration) ease;
}

.theme-toggle-btn:hover {
  background: var(--accent-green);
  color: white;
}

.theme-toggle-btn .icon {
  font-size: 1.1em;
}
</style>