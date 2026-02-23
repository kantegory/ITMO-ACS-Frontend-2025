<template>
  <header>
    <nav class="navbar navbar-expand-lg" aria-label="Главная навигация">
      <div class="container">
        <router-link class="navbar-brand" to="/" aria-label="Рецепты, главная страница">
          <span aria-hidden="true">🍳</span> Рецепты
        </router-link>
        
        <div class="d-flex align-items-center">
          <ThemeToggle />
          
          <button 
            class="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Открыть меню"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
        </div>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-center">
            <li class="nav-item">
              <router-link class="nav-link" to="/" :class="{ active: $route.path === '/' }">
                Поиск
              </router-link>
            </li>
            
            <li class="nav-item">
              <router-link class="nav-link" to="/profile">
                Личный кабинет
              </router-link>
            </li>
            
            
            <li v-if="currentUser" class="nav-item">
              <span class="nav-link current-user">
                <svg class="icon icon-sm" aria-hidden="true">
                  <use href="/images/sprite.svg#icon-user"></use>
                </svg>
                {{ currentUser.name }}
              </span>
            </li>
            
            
            <template v-if="!currentUser">
              <li class="nav-item">
                <router-link class="btn btn-outline-custom me-2 btn-icon" to="/login">
                  <svg class="icon" aria-hidden="true">
                    <use href="/images/sprite.svg#icon-log-in"></use>
                  </svg>
                  Вход
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="btn btn-custom btn-icon" to="/register">
                  <svg class="icon" aria-hidden="true">
                    <use href="/images/sprite.svg#icon-user"></use>
                  </svg>
                  Регистрация
                </router-link>
              </li>
            </template>
            
            
            <li v-else class="nav-item">
              <button class="btn btn-outline-custom btn-sm btn-icon" @click="handleLogout">
                <svg class="icon" aria-hidden="true">
                  <use href="/images/sprite.svg#icon-log-out"></use>
                </svg>
                Выйти
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '../../composables/useAuth'
import ThemeToggle from '../ui/ThemeToggle.vue'

const route = useRoute()
const { currentUser, logout, loadCurrentUser } = useAuth()

const handleLogout = () => {
  logout()
}


onMounted(() => {
  console.log('AppHeader mounted, loading user...')
  loadCurrentUser()
})
</script>

<style scoped>
.current-user {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--accent-green) !important;
  font-weight: 500;
}

.current-user .icon {
  font-size: 1.1em;
}
</style>