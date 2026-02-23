const API_URL = 'http://localhost:3000'; 
const MEALDB_API = 'https://www.themealdb.com/api/json/v1/1';

const authorsDB = {
    'Italian': 'Итальянский шеф',
    'French': 'Французский шеф',
    'Chinese': 'Китайский шеф',
    'Japanese': 'Японский шеф',
    'Thai': 'Тайский шеф',
    'Indian': 'Индийский шеф',
    'Mexican': 'Мексиканский шеф',
    'Spanish': 'Испанский шеф',
    'Greek': 'Греческий шеф',
    'Turkish': 'Турецкий шеф',
    'American': 'Американский шеф',
    'British': 'Британский шеф',
    'Irish': 'Ирландский шеф',
    'Jamaican': 'Ямайский шеф',
    'Moroccan': 'Морокканский шеф',
    'Vietnamese': 'Вьетнамский шеф',
    'Russian': 'Русский шеф',
    'Polish': 'Польский шеф',
    'Portuguese': 'Португальский шеф',
    'Brazilian': 'Бразильский шеф',
    'Croatian': 'Кроатанский шеф',
    'Egyptian': 'Египетский шеф',
    'Filipino': 'Фиоипинский шеф',
    'Hungarian': 'Венгерский шеф',
    'Malaysian': 'Малайский шеф',
    'Dutch': 'Датский шеф',
    'Norwegian': 'Норвежский шеф',
    'Peruvian': 'Шеф из Перу',
    'Swedish': 'Шведский шеф',
    'Tunisian': 'Тунийский шеф',
    'Kenyan': 'Кенийский шеф',
    'Catalan': 'Каталанский шеф',
    'Canadian': 'Канадский шеф',
    'Czech': 'Чешский шеф',
    'Ukrainian': 'Украинский шеф',
    'Finnish': 'Финский шеф',
    'Cuban': 'Кубанский шеф',
    'Dominican': 'Доминиканский шеф',
    'East French': 'Восточно-Французский шеф',
    'Sudanese': 'Суднский шеф',
    'Maori': 'Шеф Маори',
    'Unknown': 'Шеф Ольга'
};


let currentUser = null;


const difficultyMap = {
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
};



async function registerUser(name, email, password) {
    try {
        const checkResponse = await fetch(`${API_URL}/users?email=${email}`);
        const existingUsers = await checkResponse.json();
        
        if (existingUsers.length > 0) {
            alert('Пользователь с таким email уже существует');
            return false;
        }
        
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                savedRecipes: [],
                subscriptions: []
            })
        });
        
        if (!response.ok) {
            throw new Error('Ошибка при создании пользователя');
        }
        
        alert('Регистрация прошла успешно! Теперь войдите в систему.');
        window.location.href = 'login.html';
        return true;
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        alert('Ошибка при регистрации: ' + error.message);
        return false;
    }
}

async function loginUser(email, password) {
    try {
        const response = await fetch(`${API_URL}/users?email=${email}`);
        const users = await response.json();
        
        if (users.length === 0) {
            alert('Пользователь с таким email не найден');
            return false;
        }
        
        const user = users[0];
        
        if (user.password !== password) {
            alert('Неверный пароль');
            return false;
        }
        
        localStorage.setItem('currentUserId', user.id.toString());
        currentUser = user;
        
        window.location.href = 'profile.html';
        return true;
    } catch (error) {
        console.error('Ошибка входа:', error);
        alert('Ошибка при входе: ' + error.message);
        return false;
    }
}


function logout() {
    localStorage.removeItem('currentUserId');
    currentUser = null;
    window.location.href = 'login.html';
}


async function getCurrentUser() {
    const userId = localStorage.getItem('currentUserId');
    
    if (!userId) {
        return null;
    }
    
    try {
        const response = await fetch(`${API_URL}/users/${userId}`);
        if (!response.ok) {
            throw new Error('Пользователь не найден');
        }
        const user = await response.json();
        currentUser = user;
        return user;
    } catch (error) {
        console.error('Ошибка получения пользователя:', error);
        localStorage.removeItem('currentUserId');
        return null;
    }
}

async function updateUser(userData) {
    if (!currentUser) return;
    
    try {
        const response = await fetch(`${API_URL}/users/${currentUser.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        currentUser = await response.json();
        return currentUser;
    } catch (error) {
        console.error('Ошибка обновления пользователя:', error);
        throw error;
    }
}



function getAuthorName(country) {
    return authorsDB[country] || `Шеф ${country}`;
}


async function searchRecipes(query = '') {
    try {
        let url;
        if (query) {
            url = `${MEALDB_API}/search.php?s=${query}`;
        } else {
            url = `${MEALDB_API}/search.php?s=`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        return (data.meals || []).map(meal => ({
            id: meal.idMeal,
            title: meal.strMeal,
            category: meal.strCategory,
            country: meal.strArea,
            author: getAuthorName(meal.strArea),
            instructions: meal.strInstructions,
            image: meal.strMealThumb,
            tags: meal.strTags ? meal.strTags.split(',') : [],
            youtube: meal.strYoutube,
            ingredients: getIngredients(meal),
            difficulty: getDifficulty(meal.strCategory)
        }));
    } catch (error) {
        console.error('Ошибка поиска рецептов:', error);
        return [];
    }
}

function getDifficulty(category) {
    return difficultyMap[category] || 'Средне';
}

async function getRecipeById(id) {
    try {
        const response = await fetch(`${MEALDB_API}/lookup.php?i=${id}`);
        const data = await response.json();
        
        if (!data.meals || data.meals.length === 0) {
            return null;
        }
        
        const meal = data.meals[0];
        return {
            id: meal.idMeal,
            title: meal.strMeal,
            category: meal.strCategory,
            country: meal.strArea,
            author: getAuthorName(meal.strArea),
            instructions: meal.strInstructions,
            image: meal.strMealThumb,
            tags: meal.strTags ? meal.strTags.split(',') : [],
            youtube: meal.strYoutube,
            ingredients: getIngredients(meal),
            difficulty: getDifficulty(meal.strCategory)
        };
    } catch (error) {
        console.error('Ошибка получения рецепта:', error);
        return null;
    }
}

function getIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() && ingredient !== 'null' && ingredient !== '') {
            ingredients.push({
                name: ingredient,
                measure: measure || ''
            });
        }
    }
    return ingredients;
}

async function filterByCategory(category) {
    try {
        const response = await fetch(`${MEALDB_API}/filter.php?c=${category}`);
        const data = await response.json();
        
        const meals = data.meals || [];
        const detailedMeals = await Promise.all(
            meals.slice(0, 6).map(meal => getRecipeById(meal.idMeal))
        );
        
        return detailedMeals.filter(meal => meal !== null);
    } catch (error) {
        console.error('Ошибка фильтрации:', error);
        return [];
    }
}


function filterByDifficulty(recipes, difficulty) {
    if (!difficulty || difficulty === 'Все') return recipes;
    return recipes.filter(recipe => recipe.difficulty === difficulty);
}


async function saveRecipe(recipeId) {
    if (!currentUser) {
        alert('Войдите, чтобы сохранять рецепты');
        window.location.href = 'login.html';
        return;
    }
    
    const saved = currentUser.savedRecipes || [];
    if (!saved.includes(recipeId)) {
        saved.push(recipeId);
        await updateUser({ savedRecipes: saved });
        alert('Рецепт сохранен!');
    }
    
    updateSaveButton(recipeId, true);
}


async function unsaveRecipe(recipeId) {
    if (!currentUser) return;
    
    const saved = currentUser.savedRecipes || [];
    const index = saved.indexOf(recipeId);
    if (index !== -1) {
        saved.splice(index, 1);
        await updateUser({ savedRecipes: saved });
    }
    
    updateSaveButton(recipeId, false);
}


function isRecipeSaved(recipeId) {
    return currentUser && (currentUser.savedRecipes || []).includes(recipeId);
}

function updateSaveButton(recipeId, isSaved) {
    const buttons = document.querySelectorAll(`[data-recipe-id="${recipeId}"] .save-btn i`);
    buttons.forEach(icon => {
        icon.className = isSaved ? 'bi bi-bookmark-fill' : 'bi bi-bookmark';
    });
}


async function subscribeToAuthor(author) {
    if (!currentUser) {
        alert('Войдите, чтобы подписываться');
        window.location.href = 'login.html';
        return;
    }
    
    const subscriptions = currentUser.subscriptions || [];
    if (!subscriptions.includes(author)) {
        subscriptions.push(author);
        await updateUser({ subscriptions });
        alert(`Вы подписались на автора: ${author}`);
    }
    
    updateSubscribeButton(author, true);
}


async function unsubscribeFromAuthor(author) {
    if (!currentUser) return;
    
    const subscriptions = currentUser.subscriptions || [];
    const index = subscriptions.indexOf(author);
    if (index !== -1) {
        subscriptions.splice(index, 1);
        await updateUser({ subscriptions });
    }
    
    updateSubscribeButton(author, false);
}


function updateSubscribeButton(author, isSubscribed) {
    const buttons = document.querySelectorAll(`[data-author="${author}"] .subscribe-btn`);
    buttons.forEach(btn => {
        btn.textContent = isSubscribed ? '✓' : '+';
        btn.className = `subscribe-btn ${isSubscribed ? 'subscribed' : ''}`;
    });
}



async function getComments(recipeId) {
    try {
        console.log('Запрашиваем комментарии для рецепта:', recipeId);
        const response = await fetch(`${API_URL}/comments?recipeId=${recipeId}`);
        const comments = await response.json();
        console.log('Получены комментарии:', comments);
        return comments;
    } catch (error) {
        console.error('Ошибка получения комментариев:', error);
        return [];
    }
}

async function addComment(recipeId, text) {
    if (!currentUser) {
        alert('Войдите, чтобы комментировать');
        window.location.href = 'login.html';
        return false;
    }
    
    if (!text.trim()) {
        alert('Введите текст комментария');
        return false;
    }
    
    try {
        const today = new Date();
        const date = today.toLocaleDateString('ru-RU');
        
        const comment = {
            recipeId: recipeId.toString(),
            author: currentUser.name,
            text: text.trim(),
            date: date
        };
        
        console.log('Отправка комментария:', comment);
        
        const response = await fetch(`${API_URL}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(comment)
        });
        
        if (!response.ok) {
            throw new Error('Ошибка при добавлении комментария');
        }
        
        const newComment = await response.json();
        console.log('Комментарий добавлен:', newComment);
        
        await loadAndDisplayComments(recipeId);
        
        return true;
    } catch (error) {
        console.error('Ошибка добавления комментария:', error);
        alert('Не удалось добавить комментарий.');
        return false;
    }
}


async function loadAndDisplayComments(recipeId) {
    console.log('Загружаем комментарии для рецепта:', recipeId);
    const comments = await getComments(recipeId);
    displayComments(comments);
}


function displayComments(comments) {
    const container = document.getElementById('commentsContainer');
    if (!container) {
        console.error('Контейнер для комментариев не найден!');
        return;
    }
    
    console.log('Отображаем комментарии:', comments);
    container.innerHTML = '';
    
    if (comments.length === 0) {
        container.innerHTML = '<p class="text-muted">Пока нет комментариев. Будьте первым!</p>';
        return;
    }
    
    comments.forEach(comment => {
        const div = document.createElement('div');
        div.className = 'post-card';
        div.innerHTML = `
            <div>
                <strong>${comment.author}</strong>
                <small class="text-muted ms-2">${comment.date}</small>
                <p class="mt-1">${comment.text}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

function displayRecipes(recipes) {
    const container = document.getElementById('recipesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (recipes.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><p class="text-muted">Рецепты не найдены</p></div>';
        return;
    }
    
    recipes.forEach(recipe => {
        const isSaved = isRecipeSaved(recipe.id);
        const isSubscribed = currentUser && (currentUser.subscriptions || []).includes(recipe.author);
        
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.setAttribute('data-recipe-id', recipe.id);
        
        col.innerHTML = `
            <div class="recipe-card">
                <img src="${recipe.image}" class="recipe-img" alt="${recipe.title}" onerror="this.src='images/placeholder.jpg'">
                <div class="p-3">
                    <h5>${recipe.title}</h5>
                    <p class="text-muted">
                        ${recipe.category || ''} | 
                        <span class="difficulty-${recipe.difficulty}">${recipe.difficulty}</span>
                    </p>
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <div class="d-flex align-items-center gap-2">
                            <img src="images/avatar.jpg" class="avatar-small">
                            <small data-author="${recipe.author}">${recipe.author}</small>
                        </div>
                        <div class="d-flex gap-1">
                            <button class="save-btn" onclick="toggleSave('${recipe.id}')">
                                <i class="bi ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                            </button>
                            <button class="subscribe-btn ${isSubscribed ? 'subscribed' : ''}" 
                                    data-author="${recipe.author}"
                                    onclick="toggleSubscribe('${recipe.author}')">
                                ${isSubscribed ? '✓' : '+'}
                            </button>
                        </div>
                    </div>
                    <a href="recipe.html?id=${recipe.id}" class="btn btn-outline-custom btn-sm mt-3 w-100">Смотреть рецепт</a>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}


async function toggleSave(recipeId) {
    if (!currentUser) {
        alert('Войдите, чтобы сохранять рецепты');
        window.location.href = 'login.html';
        return;
    }
    
    if (isRecipeSaved(recipeId)) {
        await unsaveRecipe(recipeId);
    } else {
        await saveRecipe(recipeId);
    }
}


async function toggleSubscribe(author) {
    if (!currentUser) {
        alert('Войдите, чтобы подписываться');
        window.location.href = 'login.html';
        return;
    }
    
    const subscriptions = currentUser.subscriptions || [];
    if (subscriptions.includes(author)) {
        await unsubscribeFromAuthor(author);
    } else {
        await subscribeToAuthor(author);
    }
}


function displayRecipePage(recipe) {
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('authorName').textContent = recipe.author;
    
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients
        .map(ing => `<li>${ing.measure} ${ing.name}</li>`)
        .join('');
    
    document.getElementById('recipeInstructions').innerHTML = recipe.instructions
        .split('\r\n')
        .filter(step => step.trim())
        .map((step, i) => `<p>${i + 1}. ${step}</p>`)
        .join('');
    
    if (recipe.youtube) {
        const videoId = recipe.youtube.split('v=')[1];
        document.getElementById('recipeVideo').innerHTML = `
            <div class="ratio ratio-16x9">
                <iframe src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe>
            </div>
        `;
    }
    
    const subscribeBtn = document.getElementById('subscribeAuthorBtn');
    if (subscribeBtn && currentUser) {
        const isSubscribed = (currentUser.subscriptions || []).includes(recipe.author);
        subscribeBtn.textContent = isSubscribed ? '✓ Подписан' : '+ Подписаться';
        subscribeBtn.className = `subscribe-btn ${isSubscribed ? 'subscribed' : ''}`;
        subscribeBtn.setAttribute('onclick', `toggleSubscribe('${recipe.author}')`);
        subscribeBtn.setAttribute('data-author', recipe.author);
    }
}


function displaySavedRecipes(recipes) {
    const container = document.getElementById('savedRecipes');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (recipes.length === 0) {
        container.innerHTML = '<p class="text-muted">У вас пока нет сохраненных рецептов</p>';
        return;
    }
    
    recipes.forEach(recipe => {
        const div = document.createElement('div');
        div.className = 'post-card';
        div.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}" onerror="this.src='images/placeholder.jpg'">
            <div class="flex-grow-1">
                <h5>${recipe.title}</h5>
                <p class="text-muted mb-2">${recipe.category || ''} | ${recipe.author}</p>
                <a href="recipe.html?id=${recipe.id}" class="btn btn-outline-custom btn-sm">Открыть</a>
            </div>
        `;
        container.appendChild(div);
    });
}


function displaySubscriptions(subscriptions) {
    const container = document.getElementById('subscriptionsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (subscriptions.length === 0) {
        container.innerHTML = '<p class="text-muted">Вы пока ни на кого не подписаны</p>';
        return;
    }
    
    subscriptions.forEach(author => {
        const div = document.createElement('div');
        div.className = 'post-card';
        div.innerHTML = `
            <div class="d-flex justify-content-between align-items-center w-100">
                <div>
                    <h5 class="mb-1">${author}</h5>
                    <p class="text-muted mb-0">Шеф-повар</p>
                </div>
                <button class="subscribe-btn subscribed" onclick="toggleSubscribe('${author}')">
                    ✓ Подписан
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}


async function addCommentToCurrentRecipe() {
    console.log('Функция addCommentToCurrentRecipe вызвана');
    
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get('id');
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    
    console.log('Данные для комментария:', { recipeId, text });
    
    if (!recipeId) {
        alert('Ошибка: ID рецепта не найден');
        return;
    }
    
    const success = await addComment(recipeId, text);
    
    if (success) {
        input.value = ''; 
    }
}



document.addEventListener('DOMContentLoaded', async () => {
    console.log('Страница загружена, путь:', window.location.pathname);
    

    await getCurrentUser();
    
  
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay) {
        userNameDisplay.textContent = currentUser ? currentUser.name : 'Гость';
    }
    
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
        
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            await loginUser(email, password);
        });
    }
    
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            await registerUser(name, email, password);
        });
    }
    
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
   
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        console.log('Загрузка главной страницы');
        
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const difficultyFilter = document.getElementById('difficultyFilter');
        
        const container = document.getElementById('recipesContainer');
        if (container) {
            container.innerHTML = '<div class="col-12 text-center"><div class="spinner-border text-success" role="status"><span class="visually-hidden">Загрузка...</span></div></div>';
        }
        
        let currentRecipes = await searchRecipes('');
        displayRecipes(currentRecipes);
        
        if (searchInput) {
            searchInput.addEventListener('input', async (e) => {
                const query = e.target.value;
                currentRecipes = await searchRecipes(query);
                if (difficultyFilter && difficultyFilter.value !== 'Все') {
                    currentRecipes = filterByDifficulty(currentRecipes, difficultyFilter.value);
                }
                displayRecipes(currentRecipes);
            });
        }
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', async (e) => {
                const category = e.target.value;
                if (category && category !== 'Все категории') {
                    currentRecipes = await filterByCategory(category);
                } else {
                    currentRecipes = await searchRecipes('');
                }
                if (difficultyFilter && difficultyFilter.value !== 'Все') {
                    currentRecipes = filterByDifficulty(currentRecipes, difficultyFilter.value);
                }
                displayRecipes(currentRecipes);
            });
        }
        
        if (difficultyFilter) {
            difficultyFilter.addEventListener('change', async (e) => {
                const difficulty = e.target.value;
                const filtered = filterByDifficulty(currentRecipes, difficulty);
                displayRecipes(filtered);
            });
        }
    }
    
    
    if (window.location.pathname.includes('recipe.html')) {
        console.log('Загрузка страницы рецепта');
        
        const urlParams = new URLSearchParams(window.location.search);
        const recipeId = urlParams.get('id');
        
        if (recipeId) {
            const recipe = await getRecipeById(recipeId);
            if (recipe) {
                displayRecipePage(recipe);
            }
            
           
            await loadAndDisplayComments(recipeId);
        }
        
        
        const commentButton = document.getElementById('sendCommentBtn');
        if (commentButton) {
            console.log('Найдена кнопка комментария, привязываем обработчик');
            commentButton.addEventListener('click', function() {
                addCommentToCurrentRecipe();
            });
        }
        
        
        const commentInput = document.getElementById('commentInput');
        if (commentInput) {
            commentInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addCommentToCurrentRecipe();
                }
            });
        }
    }
    
    
    if (window.location.pathname.includes('profile.html')) {
        console.log('Загрузка страницы профиля');
        
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        
        const savedIds = currentUser.savedRecipes || [];
        const savedRecipesList = await Promise.all(
            savedIds.map(id => getRecipeById(id))
        );
        displaySavedRecipes(savedRecipesList.filter(r => r !== null));
        
        displaySubscriptions(currentUser.subscriptions || []);
    }
});