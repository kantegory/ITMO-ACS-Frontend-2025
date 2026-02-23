let currentUser = {
    name: '',
    email: ''
};

let savedRecipes = [];
let subscriptions = [];
let comments = {
    1: [
        { author: 'Анна', text: 'Очень вкусно, спасибо!', date: '2024-02-15' },
        { author: 'Петр', text: 'А можно заменить курицу на креветки?', date: '2024-02-14' }
    ],
    2: [
        { author: 'Елена', text: 'Отличный рецепт!', date: '2024-02-16' }
    ],
    3: [
        { author: 'Мария', text: 'Торт получился шикарный!', date: '2024-02-13' }
    ]
};


const recipesData = {
    1: {
        id: 1,
        title: 'Цезарь с курицей',
        time: '20 мин',
        difficulty: 'Легко',
        type: 'Салат',
        author: 'Великий шеф',
        authorAvatar: 'images/avatar.jpg',
        image: 'images/salad.jpg',
        likes: 24,
        liked: false,
        ingredients: [
            'Куриное филе - 300г',
            'Салат  - 1 пучок',
            'Помидоры черри - 100г',
            'Сыр пармезан - 50г',
            'Соус Цезарь - 100мл',
            'Гренки - 50г'
        ],
        instructions: [
            'Куриное филе нарежьте полосками, посолите, поперчите и обжарьте на растительном масле до готовности.',
            'Листья салата вымойте, обсушите и порвите руками в миску.',
            'Помидоры черри разрежьте пополам.',
            'Добавьте к салату курицу, помидоры, гренки.',
            'Полейте соусом, перемешайте и посыпьте тертым пармезаном.'
        ],
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    2: {
        id: 2,
        title: 'Паста Карбонара',
        time: '30 мин',
        difficulty: 'Средне',
        type: 'Паста',
        author: 'Итальянский шеф',
        authorAvatar: 'images/avatar.jpg',
        image: 'images/pasta.jpg',
        likes: 18,
        liked: false,
        ingredients: [
            'Спагетти - 400г',
            'Яйца - 4 шт',
            'Бекон - 200г',
            'Сыр пармезан - 100г',
            'Чеснок - 2 зубчика',
            'Соль, перец - по вкусу',
            'Сливки 20% - 100мл'
        ],
        instructions: [
            'Спагетти отварите в подсоленной воде до состояния al dente.',
            'Бекон нарежьте кубиками и обжарьте до хрустящей корочки.',
            'В миске взбейте яйца с тертым пармезаном и сливками.',
            'Слейте воду с пасты, добавьте бекон и яичную смесь.',
            'Быстро перемешайте вне огня, чтобы яйца не свернулись.',
            'Подавайте сразу, посыпав сверху пармезаном.'
        ],
        video: 'https://www.youtube.com/embed/3A2sWpLhL5U'
    },
    3: {
        id: 3,
        title: 'Шоколадный торт',
        time: '60 мин',
        difficulty: 'Сложно',
        type: 'Десерт',
        author: 'Кондитер Анна',
        authorAvatar: 'images/avatar.jpg',
        image: 'images/cake.jpg',
        likes: 32,
        liked: false,
        ingredients: [
            'Мука - 200г',
            'Сахар - 300г',
            'Какао-порошок - 100г',
            'Яйца - 4 шт',
            'Масло сливочное - 200г',
            'Разрыхлитель - 1 ч.л.',
            'Шоколад темный - 100г',
            'Соль - щепотка'
        ],
        instructions: [
            'Разогрейте духовку до 180°C. Форму смажьте маслом.',
            'Растопите сливочное масло и шоколад на водяной бане.',
            'Взбейте яйца с сахаром до пышной массы.',
            'Смешайте сухие ингредиенты: муку, какао, разрыхлитель, соль.',
            'Добавьте растопленный шоколад с маслом к яйцам, перемешайте.',
            'Постепенно всыпьте сухие ингредиенты, аккуратно перемешивая.',
            'Выпекайте 30-35 минут. Дайте остыть перед подачей.'
        ],
        video: 'https://www.youtube.com/embed/MmzxK95M_z4'
    }
};


let recipes = Object.values(recipesData);


function loadUserData() {
    const savedName = localStorage.getItem('currentUserName');
    if (savedName) {
        currentUser.name = savedName;
    } else {
        currentUser.name = '';
    }
    
    const saved = localStorage.getItem('savedRecipes');
    const subs = localStorage.getItem('subscriptions');
    if (saved) savedRecipes = JSON.parse(saved);
    if (subs) subscriptions = JSON.parse(subs);
    
    const savedComments = localStorage.getItem('comments');
    if (savedComments) {
        comments = JSON.parse(savedComments);
    } else {
        localStorage.setItem('comments', JSON.stringify(comments));
    }
}


function saveUserData() {
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
    if (currentUser.name) {
        localStorage.setItem('currentUserName', currentUser.name);
    }
    localStorage.setItem('comments', JSON.stringify(comments));
}


function logout() {
    localStorage.removeItem('savedRecipes');
    localStorage.removeItem('subscriptions');
    localStorage.removeItem('currentUserName');
    currentUser.name = '';
    currentUser.email = '';
    window.location.href = 'login.html';
}


function getCurrentRecipeId() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

function loadRecipePage() {
    const recipeId = getCurrentRecipeId();
    const recipe = recipesData[recipeId];
    
    if (!recipe) {
        window.location.href = 'index.html';
        return;
    }
    
    
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeImage').alt = recipe.title;
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('authorName').textContent = recipe.author;
    
    
    const subscribeBtn = document.getElementById('subscribeAuthorBtn');
    if (subscribeBtn) {
        subscribeBtn.dataset.author = recipe.author;
        const isSubscribed = subscriptions.includes(recipe.author);
        subscribeBtn.textContent = isSubscribed ? '✓ Подписан' : '+ Подписаться';
        subscribeBtn.className = `subscribe-btn ${isSubscribed ? 'subscribed' : ''}`;
    }
    
    
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });
    
    
    const instructionsDiv = document.getElementById('recipeInstructions');
    instructionsDiv.innerHTML = '';
    recipe.instructions.forEach((step, index) => {
        const p = document.createElement('p');
        p.textContent = `${index + 1}. ${step}`;
        instructionsDiv.appendChild(p);
    });
    
    
    const videoContainer = document.getElementById('videoContainer');
    videoContainer.innerHTML = `
        <iframe src="${recipe.video}" class="rounded-4" allowfullscreen style="width:100%; height:100%;"></iframe>
    `;
}


function displayComments() {
    const container = document.getElementById('commentsContainer');
    if (!container) return;
    
    const recipeId = getCurrentRecipeId();
    const recipeComments = comments[recipeId] || [];
    
    container.innerHTML = '';
    
    if (recipeComments.length === 0) {
        container.innerHTML = '<p class="text-muted">Пока нет комментариев. Будьте первым!</p>';
        return;
    }
    
    recipeComments.forEach(comment => {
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

function addComment() {
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    
    if (!text) {
        alert('Введите текст комментария');
        return;
    }
    
    if (!currentUser.name) {
        alert('Сначала войдите в систему');
        window.location.href = 'login.html';
        return;
    }
    
    const recipeId = getCurrentRecipeId();
    
    const newComment = {
        author: currentUser.name,
        text: text,
        date: new Date().toLocaleDateString('ru-RU')
    };
    
    if (!comments[recipeId]) {
        comments[recipeId] = [];
    }
    comments[recipeId].push(newComment);
    
    saveUserData();
    displayComments();
    input.value = '';
}


function filterRecipes() {
    const typeFilter = document.getElementById('typeFilter')?.value;
    const difficultyFilter = document.getElementById('difficultyFilter')?.value;
    const searchText = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    let filtered = recipes.filter(recipe => {
        let match = true;
        
        if (typeFilter && typeFilter !== 'Тип блюда') {
            match = match && recipe.type === typeFilter;
        }
        
        if (difficultyFilter && difficultyFilter !== 'Сложность') {
            match = match && recipe.difficulty === difficultyFilter;
        }
        
        if (searchText) {
            match = match && recipe.title.toLowerCase().includes(searchText);
        }
        
        return match;
    });
    
    displayFilteredRecipes(filtered);
}

function displayFilteredRecipes(recipesToShow) {
    const container = document.getElementById('recipesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (recipesToShow.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><p class="text-muted">Рецепты не найдены</p></div>';
        return;
    }
    
    recipesToShow.forEach(recipe => {
        const isSaved = savedRecipes.includes(recipe.id);
        
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="recipe-card">
                <img src="${recipe.image}" class="recipe-img" alt="${recipe.title}">
                <div class="p-3">
                    <h5>${recipe.title}</h5>
                    <p class="text-muted">⏱ ${recipe.time} | ${recipe.difficulty}</p>
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <div class="d-flex align-items-center gap-2">
                            <img src="${recipe.authorAvatar}" class="avatar-small" alt="Аватар автора">
                            <small>${recipe.author}</small>
                        </div>
                        <div class="d-flex gap-1">
                            <button class="like-btn" onclick="toggleLike(${recipe.id})">
                                <i class="bi ${recipe.liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                                <span class="like-count-${recipe.id}">${recipe.likes}</span>
                            </button>
                            <button class="save-btn" onclick="toggleSave(${recipe.id})">
                                <i class="bi ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                            </button>
                            <button class="subscribe-btn ${subscriptions.includes(recipe.author) ? 'subscribed' : ''}" 
                                    onclick="toggleSubscribe('${recipe.author}')">
                                ${subscriptions.includes(recipe.author) ? '✓' : '+'}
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


function toggleLike(recipeId) {
    if (!currentUser.name) {
        alert('Сначала войдите в систему');
        window.location.href = 'login.html';
        return;
    }
    
    const recipe = recipes.find(r => r.id === recipeId);
    if (recipe) {
        recipe.liked = !recipe.liked;
        recipe.likes += recipe.liked ? 1 : -1;
        
        const likeSpan = document.querySelector(`.like-count-${recipeId}`);
        if (likeSpan) {
            likeSpan.textContent = recipe.likes;
        }
        
        const likeBtn = event.currentTarget;
        const icon = likeBtn.querySelector('i');
        if (icon) {
            icon.className = recipe.liked ? 'bi bi-heart-fill' : 'bi bi-heart';
        }
    }
}

function toggleSave(recipeId) {
    if (!currentUser.name) {
        alert('Сначала войдите в систему');
        window.location.href = 'login.html';
        return;
    }
    
    const index = savedRecipes.indexOf(recipeId);
    if (index === -1) {
        savedRecipes.push(recipeId);
    } else {
        savedRecipes.splice(index, 1);
    }
    saveUserData();
    
    const saveBtn = event.currentTarget;
    const icon = saveBtn.querySelector('i');
    if (icon) {
        const isSaved = savedRecipes.includes(recipeId);
        icon.className = isSaved ? 'bi bi-bookmark-fill' : 'bi bi-bookmark';
    }
    
    if (window.location.pathname.includes('profile.html')) {
        displaySavedRecipes();
    }
}

function toggleSubscribe(author) {
    if (!currentUser.name) {
        alert('Сначала войдите в систему');
        window.location.href = 'login.html';
        return;
    }
    
    const index = subscriptions.indexOf(author);
    if (index === -1) {
        subscriptions.push(author);
    } else {
        subscriptions.splice(index, 1);
    }
    saveUserData();
    
    document.querySelectorAll('.subscribe-btn').forEach(btn => {
        if (btn.dataset.author === author || btn.getAttribute('onclick')?.includes(author)) {
            const isSubscribed = subscriptions.includes(author);
            btn.textContent = isSubscribed ? '✓' : '+';
            btn.className = `subscribe-btn ${isSubscribed ? 'subscribed' : ''}`;
        }
    });
    
    if (window.location.pathname.includes('profile.html')) {
        displaySubscriptions();
    }
}


function displaySavedRecipes() {
    const container = document.getElementById('savedRecipes');
    if (!container) return;
    
    container.innerHTML = '';
    const saved = recipes.filter(r => savedRecipes.includes(r.id));
    
    if (saved.length === 0) {
        container.innerHTML = '<p class="text-muted">У вас пока нет сохраненных рецептов</p>';
        return;
    }
    
    saved.forEach(recipe => {
        const div = document.createElement('div');
        div.className = 'post-card';
        div.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="flex-grow-1">
                <h5>${recipe.title}</h5>
                <p class="text-muted mb-2">Автор: ${recipe.author}</p>
                <a href="recipe.html?id=${recipe.id}" class="btn btn-outline-custom btn-sm">Открыть</a>
            </div>
        `;
        container.appendChild(div);
    });
}

function displaySubscriptions() {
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
                    <p class="text-muted mb-0">Кулинарный автор</p>
                </div>
                <button class="subscribe-btn subscribed" onclick="toggleSubscribe('${author}')">
                    ✓ Подписан
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}


document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay) {
        userNameDisplay.textContent = currentUser.name || 'Гость';
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    
    if (window.location.pathname.includes('recipe.html')) {
        loadRecipePage();
        displayComments();
    }
    
    
    const loginForm = document.querySelector('#loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.querySelector('#loginForm input[type="email"]');
            const passwordInput = document.querySelector('#loginForm input[type="password"]');
            
            if (emailInput && passwordInput) {
                let userName = emailInput.value.split('@')[0];
                currentUser.name = userName;
                currentUser.email = emailInput.value;
                
                localStorage.setItem('currentUserName', userName);
                
                window.location.href = 'profile.html';
            }
        });
    }
    
    
    const registerForm = document.querySelector('#registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nameInput = document.querySelector('#registerForm input[type="text"]');
            const emailInput = document.querySelector('#registerForm input[type="email"]');
            
            if (nameInput && emailInput) {
                currentUser.name = nameInput.value;
                currentUser.email = emailInput.value;
                
                localStorage.setItem('currentUserName', nameInput.value);
                
                window.location.href = 'login.html';
            }
        });
    }
    
    
    const typeFilter = document.getElementById('typeFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (typeFilter) {
        typeFilter.addEventListener('change', filterRecipes);
    }
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', filterRecipes);
    }
    if (searchInput) {
        searchInput.addEventListener('input', filterRecipes);
    }
    
    
    filterRecipes();
    
    
    if (window.location.pathname.includes('profile.html')) {
        if (!currentUser.name) {
            window.location.href = 'login.html';
            return;
        }
        displaySavedRecipes();
        displaySubscriptions();
    }
});