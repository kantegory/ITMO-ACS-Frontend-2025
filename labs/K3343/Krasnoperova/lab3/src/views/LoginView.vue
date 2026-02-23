<template>
  <main id="main-content">
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-5">
          <div class="search-card">
            <h1 class="text-center mb-4">Вход</h1>
            
            <form @submit.prevent="handleLogin" aria-label="Форма входа">
              <div class="mb-3">
                <label for="loginEmail" class="form-label">Email</label>
                <input 
                  type="email" 
                  class="form-control" 
                  id="loginEmail" 
                  v-model="email"
                  required
                  autocomplete="email"
                  aria-describedby="emailHelp"
                >
                <div id="emailHelp" class="form-text">Мы никогда не передадим ваш email третьим лицам</div>
              </div>
              
              <div class="mb-3">
                <label for="loginPassword" class="form-label">Пароль</label>
                <input 
                  type="password" 
                  class="form-control" 
                  id="loginPassword" 
                  v-model="password"
                  required
                  autocomplete="current-password"
                >
              </div>
              
              <div v-if="error" class="alert alert-danger" role="alert">
                {{ error }}
              </div>
              
              <button 
                type="submit" 
                class="btn btn-custom w-100 btn-icon"
                :disabled="loading"
              >
                <Spinner v-if="loading" size="small" />
                <template v-else>
                  <svg class="icon" aria-hidden="true">
                    <use href="/images/sprite.svg#icon-log-in"></use>
                  </svg>
                  Войти
                </template>
              </button>
            </form>
            
            <p class="text-center mt-3">
              Нет аккаунта? 
              <router-link to="/register" class="text-success">Зарегистрироваться</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'
import Spinner from '../components/ui/Spinner.vue'

const email = ref('')
const password = ref('')
const { login, loading, error } = useAuth()

const handleLogin = async () => {
  await login(email.value, password.value)
}
</script>