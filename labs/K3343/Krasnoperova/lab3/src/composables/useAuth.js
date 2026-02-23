import { ref, computed, onMounted } from 'vue'
import { userApi } from '../api'
import { useRouter } from 'vue-router'

export function useAuth() {
  const router = useRouter()
  const currentUser = ref(null)
  const loading = ref(false)
  const error = ref(null)


  const loadCurrentUser = async () => {
    const userId = localStorage.getItem('currentUserId')
    console.log('Загрузка пользователя с ID:', userId)
    
    if (!userId) {
      currentUser.value = null
      return null
    }
    
    try {
      loading.value = true
      const user = await userApi.getUserById(userId)
      console.log('Загружен пользователь:', user)
      currentUser.value = user
      return user
    } catch (err) {
      console.error('Ошибка загрузки пользователя:', err)
      localStorage.removeItem('currentUserId')
      currentUser.value = null
      return null
    } finally {
      loading.value = false
    }
  }

  
  const register = async (name, email, password) => {
    error.value = null
    loading.value = true
    
    try {
      const existing = await userApi.getUserByEmail(email)
      if (existing.length > 0) {
        error.value = 'Пользователь с таким email уже существует'
        return false
      }
      
      const newUser = {
        name,
        email,
        password,
        savedRecipes: [],
        subscriptions: []
      }
      
      await userApi.createUser(newUser)
      return true
    } catch (err) {
      error.value = 'Ошибка при регистрации'
      console.error(err)
      return false
    } finally {
      loading.value = false
    }
  }

  
  const login = async (email, password) => {
    error.value = null
    loading.value = true
    
    try {
      const users = await userApi.getUserByEmail(email)
      
      if (users.length === 0) {
        error.value = 'Пользователь не найден'
        return false
      }
      
      const user = users[0]
      
      if (user.password !== password) {
        error.value = 'Неверный пароль'
        return false
      }
      
      localStorage.setItem('currentUserId', user.id.toString())
      console.log('Сохранен userId:', user.id)
      
      currentUser.value = user
      console.log('Текущий пользователь установлен:', currentUser.value)
      
      await router.push('/profile')
      return true
    } catch (err) {
      error.value = 'Ошибка при входе'
      console.error(err)
      return false
    } finally {
      loading.value = false
    }
  }

 
  const logout = () => {
    localStorage.removeItem('currentUserId')
    currentUser.value = null
    router.push('/')
  }


  const saveRecipe = async (recipeId) => {
    console.log('saveRecipe called', { currentUser: currentUser.value, recipeId })
    
    if (!currentUser.value) {
      console.log('Нет текущего пользователя, перенаправление на login')
      router.push('/login')
      return false
    }
    
    try {
      const saved = currentUser.value.savedRecipes || []
      if (!saved.includes(recipeId)) {
        saved.push(recipeId)
        console.log('Обновление savedRecipes:', saved)
        
        
        const updatedUser = await userApi.updateUser(currentUser.value.id, { savedRecipes: saved })
        console.log('Ответ от сервера:', updatedUser)
        
        
        currentUser.value = { ...currentUser.value, savedRecipes: saved }
        console.log('Пользователь обновлен:', currentUser.value)
        
        
        alert('Рецепт сохранен!')
        return true
      } else {
        console.log('Рецепт уже сохранен')
        return false
      }
    } catch (err) {
      console.error('Ошибка сохранения рецепта:', err)
      alert('Ошибка при сохранении рецепта')
      return false
    }
  }

  
  const unsaveRecipe = async (recipeId) => {
    console.log('unsaveRecipe called', { currentUser: currentUser.value, recipeId })
    
    if (!currentUser.value) return false
    
    try {
      const saved = currentUser.value.savedRecipes || []
      const index = saved.indexOf(recipeId)
      if (index !== -1) {
        saved.splice(index, 1)
        console.log('Обновление savedRecipes:', saved)
        
        
        const updatedUser = await userApi.updateUser(currentUser.value.id, { savedRecipes: saved })
        console.log('Ответ от сервера:', updatedUser)
        
        
        currentUser.value = { ...currentUser.value, savedRecipes: saved }
        console.log('Пользователь обновлен:', currentUser.value)
        
        
        alert('Рецепт удален из сохраненных!')
        return true
      }
      return false
    } catch (err) {
      console.error('Ошибка удаления из сохраненных:', err)
      alert('Ошибка при удалении из сохраненных')
      return false
    }
  }

  
  const isRecipeSaved = (recipeId) => {
    if (!currentUser.value) return false
    const result = currentUser.value.savedRecipes?.includes(recipeId) || false
    console.log('isRecipeSaved', { recipeId, saved: currentUser.value.savedRecipes, result })
    return result
  }

 
  const subscribeToAuthor = async (author) => {
    console.log('subscribeToAuthor called', { currentUser: currentUser.value, author })
    
    if (!currentUser.value) {
      router.push('/login')
      return false
    }
    
    try {
      const subscriptions = currentUser.value.subscriptions || []
      if (!subscriptions.includes(author)) {
        subscriptions.push(author)
        console.log('Обновление subscriptions:', subscriptions)
        
        
        const updatedUser = await userApi.updateUser(currentUser.value.id, { subscriptions })
        console.log('Ответ от сервера:', updatedUser)
        
        
        currentUser.value = { ...currentUser.value, subscriptions }
        console.log('Пользователь обновлен:', currentUser.value)
        
        alert(`Вы подписались на ${author}!`)
        return true
      }
      return false
    } catch (err) {
      console.error('Ошибка подписки:', err)
      alert('Ошибка при подписке')
      return false
    }
  }

  
  const unsubscribeFromAuthor = async (author) => {
    console.log('unsubscribeFromAuthor called', { currentUser: currentUser.value, author })
    
    if (!currentUser.value) return false
    
    try {
      const subscriptions = currentUser.value.subscriptions || []
      const index = subscriptions.indexOf(author)
      if (index !== -1) {
        subscriptions.splice(index, 1)
        console.log('Обновление subscriptions:', subscriptions)
        
        
        const updatedUser = await userApi.updateUser(currentUser.value.id, { subscriptions })
        console.log('Ответ от сервера:', updatedUser)
        
        
        currentUser.value = { ...currentUser.value, subscriptions }
        console.log('Пользователь обновлен:', currentUser.value)
        
        alert(`Вы отписались от ${author}!`)
        return true
      }
      return false
    } catch (err) {
      console.error('Ошибка отписки:', err)
      alert('Ошибка при отписке')
      return false
    }
  }

  
  const isSubscribed = (author) => {
    if (!currentUser.value) return false
    const result = currentUser.value.subscriptions?.includes(author) || false
    console.log('isSubscribed', { author, subscriptions: currentUser.value.subscriptions, result })
    return result
  }

  
  onMounted(() => {
    loadCurrentUser()
  })

  return {
    currentUser: computed(() => currentUser.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    loadCurrentUser,
    register,
    login,
    logout,
    saveRecipe,
    unsaveRecipe,
    isRecipeSaved,
    subscribeToAuthor,
    unsubscribeFromAuthor,
    isSubscribed
  }
}