<template>
  <main id="main-content">
    <div class="container my-4">
      <div v-if="loading" class="text-center">
        <Spinner />
      </div>
      
      <div v-else-if="!recipe" class="text-center">
        <p class="text-muted">Рецепт не найден</p>
      </div>
      
      <div v-else class="row">
        <div class="col-md-8">
          <article>
            <img 
              :src="recipe.image" 
              class="img-fluid rounded-4 mb-3" 
              :alt="recipe.title"
              style="width: 100%; height: 400px; object-fit: cover;"
              @error="handleImageError"
            >
            <h1>{{ recipe.title }}</h1>
            
            <section aria-labelledby="ingredients-heading">
              <h2 id="ingredients-heading" class="h5 mt-4">
                <svg class="icon" aria-hidden="true">
                  <use href="/images/sprite.svg#icon-book"></use>
                </svg>
                Ингредиенты
              </h2>
              <ul class="list-unstyled">
                <li v-for="(ing, index) in recipe.ingredients" :key="index">
                  <span class="ingredient-name">{{ ing.name }}</span> - 
                  <span class="ingredient-measure">{{ ing.measure }}</span>
                </li>
              </ul>
            </section>
            
            <section aria-labelledby="instructions-heading">
              <h2 id="instructions-heading" class="h5 mt-4">
                <svg class="icon" aria-hidden="true">
                  <use href="/images/sprite.svg#icon-thermometer"></use>
                </svg>
                Пошаговый рецепт
              </h2>
              <div class="mb-4">
                <p v-for="(step, index) in formattedInstructions" :key="index">
                  <span class="step-number">{{ index + 1 }}.</span> {{ step }}
                </p>
              </div>
            </section>
            
            <div v-if="recipe.youtube" class="my-3 ratio ratio-16x9">
              <iframe 
                :src="youtubeEmbedUrl" 
                :title="`Видео рецепта ${recipe.title}`"
                allowfullscreen
              ></iframe>
            </div>
            
            <CommentSection 
              :recipe-id="recipe.id"
              @comment-added="loadComments"
            />
          </article>
        </div>
        
        <div class="col-md-4">
          <aside class="filter-sidebar" aria-label="Информация об авторе">
            <h2 class="h5">Автор</h2>
            <div class="d-flex align-items-center gap-2 mb-3">
              <img src="/images/avatar.jpg" class="avatar-small" alt="">
              <span>{{ recipe.author }}</span>
              <button 
                class="subscribe-btn btn-icon" 
                :class="{ subscribed: isSubscribed }"
                @click="toggleSubscribe"
                :aria-label="isSubscribed ? 'Отписаться от автора' : 'Подписаться на автора'"
              >
                <svg class="icon" aria-hidden="true">
                  <use :href="`/images/sprite.svg#${isSubscribed ? 'icon-check' : 'icon-plus'}`"></use>
                </svg>
                {{ isSubscribed ? 'Подписан' : 'Подписаться' }}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipes } from '../composables/useRecipes'
import { useAuth } from '../composables/useAuth'
import { useComments } from '../composables/useComments'
import CommentSection from '../components/comments/CommentSection.vue'
import Spinner from '../components/ui/Spinner.vue'

const route = useRoute()
const { currentRecipe, loading, loadRecipeById } = useRecipes()
const { isSubscribed: checkSubscribed, subscribeToAuthor, unsubscribeFromAuthor } = useAuth()
const { loadComments } = useComments()

const recipe = currentRecipe
const isSubscribed = computed(() => checkSubscribed(recipe.value?.author))

const formattedInstructions = computed(() => {
  if (!recipe.value?.instructions) return []
  return recipe.value.instructions.split('\r\n').filter(step => step.trim())
})

const youtubeEmbedUrl = computed(() => {
  if (!recipe.value?.youtube) return ''
  const videoId = recipe.value.youtube.split('v=')[1]
  return `https://www.youtube.com/embed/${videoId}`
})

const toggleSubscribe = async () => {
  if (isSubscribed.value) {
    await unsubscribeFromAuthor(recipe.value.author)
  } else {
    await subscribeToAuthor(recipe.value.author)
  }
}

const handleImageError = (e) => {
  e.target.src = '/images/placeholder.jpg'
}

onMounted(async () => {
  const recipeId = route.params.id
  await loadRecipeById(recipeId)
})
</script>