<template>
  <section aria-labelledby="comments-heading" class="comment-section mt-5">
    <h2 id="comments-heading" class="h5">
      <svg class="icon" aria-hidden="true">
        <use href="/images/sprite.svg#icon-message-square"></use>
      </svg>
      Комментарии
    </h2>
    
    <div v-if="loading" class="text-center">
      <Spinner size="small" />
    </div>
    
    <div v-else-if="comments.length === 0" class="mb-3">
      <p class="text-muted" role="status">Напишите комментарий</p>
    </div>
    
    <div v-else id="commentsContainer" class="mb-3" role="list" aria-label="Список комментариев">
      <div 
        v-for="(comment, index) in comments" 
        :key="index"
        class="post-card"
        role="listitem"
      >
        <div>
          <strong>{{ comment.author }}</strong>
          <time class="text-muted ms-2">{{ comment.date }}</time>
          <p class="mt-1">{{ comment.text }}</p>
        </div>
      </div>
    </div>
    
    <div class="input-group mt-3">
      <label for="commentInput" class="visually-hidden">Текст комментария</label>
      <input 
        type="text" 
        class="form-control" 
        id="commentInput" 
        v-model="newComment"
        placeholder="Ваш комментарий..."
        aria-label="Введите комментарий"
        @keyup.enter="submitComment"
      >
      <button 
        class="btn btn-custom btn-icon" 
        type="button" 
        @click="submitComment"
        :disabled="!newComment.trim()"
        aria-label="Отправить комментарий"
      >
        <svg class="icon" aria-hidden="true">
          <use href="/images/sprite.svg#icon-message-square"></use>
        </svg>
        Отправить
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useComments } from '../../composables/useComments'
import { useAuth } from '../../composables/useAuth'
import Spinner from '../ui/Spinner.vue'

const props = defineProps({
  recipeId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['comment-added'])

const { comments, loading, loadComments, addComment } = useComments()
const { currentUser } = useAuth()
const newComment = ref('')

const submitComment = async () => {
  if (!currentUser.value) {
    alert('Войдите, чтобы комментировать')
    return
  }
  
  const success = await addComment(props.recipeId, currentUser.value.name, newComment.value)
  if (success) {
    newComment.value = ''
    emit('comment-added')
  }
}

onMounted(() => {
  loadComments(props.recipeId)
})
</script>