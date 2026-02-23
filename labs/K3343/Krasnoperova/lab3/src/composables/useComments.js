import { ref } from 'vue'
import { commentApi } from '../api'

export function useComments() {
  const comments = ref([])
  const loading = ref(false)

  
  const loadComments = async (recipeId) => {
    loading.value = true
    try {
      comments.value = await commentApi.getComments(recipeId)
    } catch (error) {
      console.error('Ошибка загрузки комментариев:', error)
      comments.value = []
    } finally {
      loading.value = false
    }
  }

  
  const addComment = async (recipeId, author, text) => {
    if (!text.trim()) return false
    
    try {
      const newComment = {
        recipeId: recipeId.toString(),
        author,
        text: text.trim(),
        date: new Date().toLocaleDateString('ru-RU')
      }
      
      await commentApi.addComment(newComment)
      await loadComments(recipeId)
      return true
    } catch (error) {
      console.error('Ошибка добавления комментария:', error)
      return false
    }
  }

  return {
    comments,
    loading,
    loadComments,
    addComment
  }
}