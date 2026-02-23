<template>
  <main id="main-content">
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-5">
          <div class="search-card">
            <h1 class="text-center mb-4">Регистрация</h1>
            
            <form @submit.prevent="handleRegister" aria-label="Форма регистрации">
              <div class="mb-3">
                <label for="registerName" class="form-label">Имя</label>
                <input 
                  type="text" 
                  class="form-control" 
                  id="registerName" 
                  v-model="name"
                  required
                  autocomplete="name"
                  aria-describedby="nameHelp"
                >
                <div id="nameHelp" class="form-text">Введите ваше имя</div>
              </div>
              
              <div class="mb-3">
                <label for="registerEmail" class="form-label">Email</label>
                <input 
                  type="email" 
                  class="form-control" 
                  id="registerEmail" 
                  v-model="email"
                  required
                  autocomplete="email"
                  aria-describedby="emailHelp"
                >
                <div id="emailHelp" class="form-text">На этот email придет подтверждение</div>
              </div>
              
              <div class="mb-3">
                <label for="registerPassword" class="form-label">Пароль</label>
                <input 
                  type="password" 
                  class="form-control" 
                  id="registerPassword" 
                  v-model="password"
                  required
                  autocomplete="new-password"
                  aria-describedby="passwordHelp"
                  minlength="6"
                >
                <div id="passwordHelp" class="form-text">Минимум 6 символов</div>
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
                    <use href="/images/sprite.svg#icon-user"></use>
                  </svg>
                  Создать аккаунт
                </template>
              </button>
            </form>
            
            <p class="text-center mt-3">
              Уже есть аккаунт? 
              <router-link to="/login" class="text-success">Войти</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import Spinner from '../components/ui/Spinner.vue'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const { register, loading, error } = useAuth()

const handleRegister = async () => {
  const success = await register(name.value, email.value, password.value)
  if (success) {
    router.push('/login')
  }
}
</script>