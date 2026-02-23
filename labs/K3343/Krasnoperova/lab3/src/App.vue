<template>
  <div class="app" :data-theme="currentTheme">
    <a href="#main-content" class="visually-hidden-focusable">Перейти к основному содержанию</a>
    
    <AppHeader />
    
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTheme } from './composables/useTheme'
import { useAuth } from './composables/useAuth'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'

const { currentTheme } = useTheme()
const { loadCurrentUser } = useAuth()


onMounted(async () => {
  console.log('App mounted, loading user...')
  await loadCurrentUser()
})
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>