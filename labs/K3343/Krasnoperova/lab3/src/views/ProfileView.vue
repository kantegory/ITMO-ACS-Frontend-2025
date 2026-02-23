<template>
  <main id="main-content">
    <div class="container mt-4">
      <h1 class="visually-hidden">Личный кабинет</h1>
      
      <div v-if="loading" class="text-center">
        <Spinner />
      </div>
      
      <div v-else-if="!currentUser" class="text-center">
        <p class="text-muted">Пожалуйста, войдите в систему</p>
        <router-link to="/login" class="btn btn-custom">Войти</router-link>
      </div>
      
      <template v-else>
        <ul class="nav nav-tabs mb-4" id="profileTab" role="tablist" aria-label="Вкладки профиля">
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'saved' }"
              @click="activeTab = 'saved'"
              type="button" 
              role="tab"
            >
              <svg class="icon icon-sm" aria-hidden="true">
                <use href="/images/sprite.svg#icon-bookmark"></use>
              </svg>
              Сохраненные рецепты
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'subscriptions' }"
              @click="activeTab = 'subscriptions'"
              type="button" 
              role="tab"
            >
              <svg class="icon icon-sm" aria-hidden="true">
                <use href="/images/sprite.svg#icon-user"></use>
              </svg>
              Мои подписки
            </button>
          </li>
        </ul>
        
        <div class="tab-content">
          
          <div v-show="activeTab === 'saved'" role="tabpanel">
            <h2 class="mb-3">Сохраненные рецепты</h2>
            
            <div v-if="loadingSaved" class="text-center">
              <Spinner />
            </div>
            
            <div v-else-if="savedRecipes.length === 0" class="text-center">
              <p class="text-muted">У вас пока нет сохраненных рецептов</p>
            </div>
            
            <div v-else class="saved-recipes-list">
              <div 
                v-for="recipe in savedRecipes" 
                :key="recipe.id"
                class="post-card"
                role="listitem"
              >
                <img 
                  :src="recipe.image" 
                  :alt="recipe.title"
                  @error="handleImageError"
                >
                <div class="flex-grow-1">
                  <h3 class="h5">{{ recipe.title }}</h3>
                  <p class="text-muted mb-2">
                    <svg class="icon icon-sm" aria-hidden="true">
                      <use href="/images/sprite.svg#icon-user"></use>
                    </svg>
                    {{ recipe.author }}
                  </p>
                  <router-link 
                    :to="`/recipe/${recipe.id}`" 
                    class="btn btn-outline-custom btn-sm btn-icon"
                  >
                    <svg class="icon" aria-hidden="true">
                      <use href="/images/sprite.svg#icon-book"></use>
                    </svg>
                    Открыть
                  </router-link>
                </div>
              </div>
            </div>
          </div>
          
          
          <div v-show="activeTab === 'subscriptions'" role="tabpanel">
            <h2 class="mb-3">Мои подписки</h2>
            
            <div v-if="!currentUser.subscriptions?.length" class="text-center">
              <p class="text-muted">Вы пока ни на кого не подписаны</p>
            </div>
            
            <div v-else class="subscriptions-list">
              <div 
                v-for="author in currentUser.subscriptions" 
                :key="author"
                class="post-card"
                role="listitem"
              >
                <div class="d-flex justify-content-between align-items-center w-100">
                  <div>
                    <h3 class="h5 mb-1">
                      <svg class="icon icon-sm" aria-hidden="true">
                        <use href="/images/sprite.svg#icon-user"></use>
                      </svg>
                      {{ author }}
                    </h3>
                    <p class="text-muted mb-0">Шеф-повар</p>
                  </div>
                  <button 
                    class="subscribe-btn subscribed btn-icon" 
                    @click="unsubscribe(author)"
                    :aria-label="`Отписаться от автора ${author}`"
                  >
                    <svg class="icon" aria-hidden="true">
                      <use href="/images/sprite.svg#icon-check"></use>
                    </svg>
                    <span class="visually-hidden">Подписан</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useRecipes } from '../composables/useRecipes'
import Spinner from '../components/ui/Spinner.vue'

const activeTab = ref('saved')
const { currentUser, unsubscribeFromAuthor, loadCurrentUser } = useAuth()
const { loadRecipeById } = useRecipes()

const savedRecipes = ref([])
const loadingSaved = ref(false)

const loadSavedRecipes = async () => {
  if (!currentUser.value?.savedRecipes?.length) {
    savedRecipes.value = []
    return
  }
  
  loadingSaved.value = true
  try {
    const recipes = await Promise.all(
      currentUser.value.savedRecipes.map(id => loadRecipeById(id))
    )
    savedRecipes.value = recipes.filter(r => r !== null)
  } catch (error) {
    console.error('Ошибка загрузки сохраненных рецептов:', error)
  } finally {
    loadingSaved.value = false
  }
}

const unsubscribe = async (author) => {
  await unsubscribeFromAuthor(author)
}

const handleImageError = (e) => {
  e.target.src = '/images/placeholder.jpg'
}


onMounted(async () => {
  await loadCurrentUser()
  await loadSavedRecipes()
})


watch(currentUser, () => {
  loadSavedRecipes()
}, { deep: true })
</script>