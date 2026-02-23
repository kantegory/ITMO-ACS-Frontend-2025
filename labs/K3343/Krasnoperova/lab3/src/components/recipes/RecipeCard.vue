<template>
  <div class="recipe-card">
    <img 
      :src="recipe.image" 
      class="recipe-img" 
      :alt="recipe.title" 
      @error="handleImageError"
    >
    <div class="p-3">
      <h3 class="h5">{{ recipe.title }}</h3>
      <p class="text-muted">
         
        <svg class="icon icon-sm" aria-hidden="true">
          <use href="/images/sprite.svg#icon-thermometer"></use>
        </svg>
        <span :class="`difficulty-${recipe.difficulty}`">{{ recipe.difficulty }}</span>
      </p>
      
      <div class="d-flex justify-content-between align-items-center mt-2">
        <div class="d-flex align-items-center gap-2">
          <img src="/images/avatar.jpg" class="avatar-small" :alt="`Аватар автора ${recipe.author}`">
          <span>{{ recipe.author }}</span>
        </div>
        
        <div class="d-flex gap-1">
          <button 
            class="save-btn btn-icon" 
            @click.stop="handleSaveClick"
            :aria-label="isSaved ? 'Удалить из сохраненных' : 'Сохранить рецепт'"
            :disabled="saving"
          >
            <svg class="icon" aria-hidden="true">
              <use :href="`/images/sprite.svg#${isSaved ? 'icon-bookmark-fill' : 'icon-bookmark'}`"></use>
            </svg>
            <span class="visually-hidden">{{ isSaved ? 'Сохранено' : 'Сохранить' }}</span>
          </button>
          
          <button 
            class="subscribe-btn btn-icon" 
            :class="{ subscribed: isSubscribed }"
            @click.stop="handleSubscribeClick"
            :aria-label="isSubscribed ? 'Отписаться от автора' : 'Подписаться на автора'"
            :disabled="subscribing"
          >
            <svg class="icon" aria-hidden="true">
              <use :href="`/images/sprite.svg#${isSubscribed ? 'icon-check' : 'icon-plus'}`"></use>
            </svg>
            <span class="visually-hidden">{{ isSubscribed ? 'Подписан' : 'Подписаться' }}</span>
          </button>
        </div>
      </div>
      
      <router-link 
        :to="`/recipe/${recipe.id}`" 
        class="btn btn-outline-custom btn-sm mt-3 w-100 btn-icon"
        :aria-label="`Смотреть рецепт ${recipe.title}`"
      >
        <svg class="icon" aria-hidden="true">
          <use href="/images/sprite.svg#icon-book"></use>
        </svg>
        Смотреть рецепт
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAuth } from '../../composables/useAuth'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['save', 'subscribe'])

const { isRecipeSaved, isSubscribed: checkSubscribed, saveRecipe, unsaveRecipe, subscribeToAuthor, unsubscribeFromAuthor } = useAuth()

const saving = ref(false)
const subscribing = ref(false)

const isSaved = computed(() => isRecipeSaved(props.recipe.id))
const isSubscribed = computed(() => checkSubscribed(props.recipe.author))

const handleSaveClick = async () => {
  if (saving.value) return
  
  saving.value = true
  try {
    if (isSaved.value) {
      await unsaveRecipe(props.recipe.id)
    } else {
      await saveRecipe(props.recipe.id)
    }

    emit('save', props.recipe.id)
  } catch (error) {
    console.error('Ошибка при сохранении:', error)
  } finally {
    saving.value = false
  }
}

const handleSubscribeClick = async () => {
  if (subscribing.value) return
  
  subscribing.value = true
  try {
    if (isSubscribed.value) {
      await unsubscribeFromAuthor(props.recipe.author)
    } else {
      await subscribeToAuthor(props.recipe.author)
    }
    emit('subscribe', props.recipe.author)
  } catch (error) {
    console.error('Ошибка при подписке:', error)
  } finally {
    subscribing.value = false
  }
}

const handleImageError = (e) => {
  e.target.src = '/images/placeholder.jpg'
}
</script>