import axios from 'axios'

const API_URL = 'http://localhost:3000'
const RECIPES_URL = '/recipes.json' 


const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})



export const userApi = {
  
  getUserByEmail: async (email) => {
    try {
      const response = await apiClient.get(`/users?email=${email}`)
      return response.data
    } catch (error) {
      console.error('Ошибка получения пользователя по email:', error)
      return []
    }
  },
  
  
  getUserById: async (id) => {
    try {
      const response = await apiClient.get(`/users/${id}`)
      return response.data
    } catch (error) {
      console.error('Ошибка получения пользователя по ID:', error)
      return null
    }
  },
  
  
  createUser: async (userData) => {
    try {
      const response = await apiClient.post('/users', userData)
      return response.data
    } catch (error) {
      console.error('Ошибка создания пользователя:', error)
      throw error
    }
  },
  
  
  updateUser: async (id, userData) => {
    try {
      const response = await apiClient.patch(`/users/${id}`, userData)
      return response.data
    } catch (error) {
      console.error('Ошибка обновления пользователя:', error)
      throw error
    }
  }
}



export const commentApi = {
  
  getComments: async (recipeId) => {
    try {
      const response = await apiClient.get(`/comments?recipeId=${recipeId}`)
      return response.data
    } catch (error) {
      console.error('Ошибка получения комментариев:', error)
      return []
    }
  },
  
  
  addComment: async (commentData) => {
    try {
      const response = await apiClient.post('/comments', commentData)
      return response.data
    } catch (error) {
      console.error('Ошибка добавления комментария:', error)
      throw error
    }
  }
}




let recipesCache = null

export const recipeApi = {
  
  getAllRecipes: async () => {
    if (recipesCache) return recipesCache
    
    try {
      const response = await axios.get(RECIPES_URL)
      recipesCache = response.data.recipes
      return recipesCache
    } catch (error) {
      console.error('Ошибка загрузки рецептов:', error)
      return []
    }
  },
  
  
  getRecipeById: async (id) => {
    const recipes = await recipeApi.getAllRecipes()
    return recipes.find(r => r.id === id) || null
  }
}



export const authorsDB = {
  'Italian': 'Марио Росси',
  'French': 'Пьер Дюпон',
  'Chinese': 'Ли Вэй',
  'Japanese': 'Сато Хироши',
  'Thai': 'Апичай Сомчай',
  'Indian': 'Радж Кумар',
  'Mexican': 'Карлос Гарсия',
  'Spanish': 'Хосе Мартинес',
  'Greek': 'Никос Пападопулос',
  'Turkish': 'Мехмет Йылмаз',
  'American': 'Джон Смит',
  'British': 'Джеймс Браун',
  'Irish': 'Патрик О\'Коннор',
  'Jamaican': 'Маркус Браун',
  'Moroccan': 'Юсеф Аль-Фаси',
  'Vietnamese': 'Нгуен Ван Ань',
  'Russian': 'Анна Иванова',
  'Polish': 'Анна Ковальска',
  'Portuguese': 'Мария Сантос',
  'Brazilian': 'Жуан Силва',
  'Croatian': 'Иван Хорват',
  'Egyptian': 'Мохамед Али',
  'Filipino': 'Мария Сантос',
  'Hungarian': 'Иштван Надь',
  'Malaysian': 'Ахмад Бин Абдулла',
  'Dutch': 'Питер Янссен',
  'Norwegian': 'Эрик Ларсен',
  'Peruvian': 'Алехандро Меса',
  'Swedish': 'Эрик Йоханссон',
  'Tunisian': 'Ахмед Бен Салем',
  'Kenyan': 'Кипчоге Кейно',
  'Catalan': 'Жорди Пуч',
  'Canadian': 'Дэвид Томпсон',
  'Czech': 'Ян Новак',
  'Ukrainian': 'Ольга Коваленко',
  'Finnish': 'Матти Корхонен',
  'Cuban': 'Алехандро Перес',
  'Dominican': 'Хуан Мартинес',
  'East French': 'Пьер Дюпон',
  'Sudanese': 'Омар Хассан',
  'Maori': 'Тухиа Паки',
  'Unknown': 'Шеф Мадисон'
}



export const difficultyMap = {
  'Beef': 'Средне',
  'Chicken': 'Легко',
  'Dessert': 'Сложно',
  'Pasta': 'Легко',
  'Seafood': 'Средне',
  'Vegetarian': 'Легко',
  'Breakfast': 'Легко',
  'Lamb': 'Сложно',
  'Miscellaneous': 'Средне',
  'Pork': 'Средне',
  'Side': 'Легко',
  'Starter': 'Легко',
  'Vegan': 'Легко',
  'Goat': 'Сложно'
}