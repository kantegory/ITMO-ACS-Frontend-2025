import { ref, computed, watch } from 'vue'
import { recipeApi } from '../api'

export function useRecipes() {
  const allRecipes = ref([])
  const filteredRecipes = ref([])
  const currentRecipe = ref(null)
  const loading = ref(false)
  const searchQuery = ref('')
  const categoryFilter = ref('')
  const difficultyFilter = ref('Все')


  const loadRecipes = async () => {
    loading.value = true
    try {
      allRecipes.value = await recipeApi.getAllRecipes()
      applyFilters()
    } catch (error) {
      console.error('Ошибка загрузки рецептов:', error)
    } finally {
      loading.value = false
    }
  }

  
  const loadRecipeById = async (id) => {
    loading.value = true
    try {
      currentRecipe.value = await recipeApi.getRecipeById(id)
      return currentRecipe.value
    } catch (error) {
      console.error('Ошибка загрузки рецепта:', error)
      return null
    } finally {
      loading.value = false
    }
  }

  
  const applyFilters = () => {
    let filtered = [...allRecipes.value]
    
    
    if (searchQuery.value) {
      const lowerQuery = searchQuery.value.toLowerCase()
      filtered = filtered.filter(r => 
        r.title.toLowerCase().includes(lowerQuery) ||
        r.category.toLowerCase().includes(lowerQuery)
      )
    }
    
    
    if (categoryFilter.value && categoryFilter.value !== 'Все категории' && categoryFilter.value !== '') {
      filtered = filtered.filter(r => r.category === categoryFilter.value)
    }
    
    
    if (difficultyFilter.value && difficultyFilter.value !== 'Все') {
      filtered = filtered.filter(r => r.difficulty === difficultyFilter.value)
    }
    
    filteredRecipes.value = filtered
  }

  
  const resetFilters = () => {
    searchQuery.value = ''
    categoryFilter.value = ''
    difficultyFilter.value = 'Все'
    applyFilters()
  }

  
  watch([searchQuery, categoryFilter, difficultyFilter], () => {
    applyFilters()
  }, { immediate: true })

  return {
    recipes: computed(() => filteredRecipes.value),
    allRecipes: computed(() => allRecipes.value),
    currentRecipe,
    loading,
    searchQuery,
    categoryFilter,
    difficultyFilter,
    loadRecipes,
    loadRecipeById,
    searchRecipes: (query) => {
      searchQuery.value = query
    },
    applyFilters,
    resetFilters
  }
}