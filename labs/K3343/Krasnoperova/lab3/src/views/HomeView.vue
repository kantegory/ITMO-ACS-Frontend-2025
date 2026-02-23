<template>
  <main id="main-content">
    <section class="hero-section" aria-labelledby="hero-heading">
      <div class="container text-center">
        <h1 id="hero-heading" class="hero-title mb-4">Найти рецепт</h1>
        <div class="row justify-content-center">
          <div class="col-md-8">
            <div class="search-card" role="search">
              <RecipeFilters 
                v-model:search="searchQuery"
                v-model:category="categoryFilter"
                v-model:difficulty="difficultyFilter"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="container my-5">
      <h2 class="mb-4">Рецепты со всего мира</h2>
      
      <div v-if="loading" class="text-center">
        <Spinner />
      </div>
      
      <div v-else-if="recipes.length === 0" class="text-center">
        <p class="text-muted" role="status">Рецепты не найдены</p>
      </div>
      
      <div v-else class="row g-4" role="list" aria-label="Список рецептов">
        <div 
          v-for="recipe in recipes" 
          :key="recipe.id" 
          class="col-md-4 mb-4"
          role="listitem"
        >
          <RecipeCard 
            :recipe="recipe" 
            @save="handleSave"
            @subscribe="handleSubscribe"
          />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRecipes } from '../composables/useRecipes'
import { useAuth } from '../composables/useAuth'
import RecipeFilters from '../components/recipes/RecipeFilters.vue'
import RecipeCard from '../components/recipes/RecipeCard.vue'
import Spinner from '../components/ui/Spinner.vue'

const {
  recipes,
  loading,
  searchQuery,
  categoryFilter,
  difficultyFilter,
  loadRecipes
} = useRecipes()

const { saveRecipe, unsaveRecipe, isRecipeSaved, subscribeToAuthor, unsubscribeFromAuthor, currentUser } = useAuth()

const handleSave = async (recipeId) => {
  console.log('HomeView: handleSave called', { recipeId, currentUser: currentUser.value })
  if (isRecipeSaved(recipeId)) {
    await unsaveRecipe(recipeId)
  } else {
    await saveRecipe(recipeId)
  }
}

const handleSubscribe = async (author) => {
  console.log('HomeView: handleSubscribe called', { author, currentUser: currentUser.value })
  
}

onMounted(() => {
  console.log('HomeView mounted')
  loadRecipes()
})
</script>