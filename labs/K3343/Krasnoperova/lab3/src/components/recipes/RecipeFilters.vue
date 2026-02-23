<template>
  <div class="filters-container">
    <div class="input-group mb-3">
      <label for="searchInput" class="visually-hidden">Поиск рецептов</label>
      <input 
        type="text" 
        class="form-control form-control-lg" 
        placeholder="Поиск рецептов..." 
        id="searchInput"
        :value="search"
        @input="$emit('update:search', $event.target.value)"
        aria-describedby="search-description"
      >
      <button class="btn btn-custom btn-icon" type="button" @click="$emit('apply')" aria-label="Найти">
        <svg class="icon" aria-hidden="true">
          <use href="/images/sprite.svg#icon-search"></use>
        </svg>
        Найти
      </button>
    </div>
    <span id="search-description" class="visually-hidden">
      Введите название рецепта или ингредиент
    </span>
    
    <div class="row g-2">
      <div class="col-md-6">
        <label for="categoryFilter" class="visually-hidden">Фильтр по категории</label>
        <select 
          class="form-select" 
          id="categoryFilter" 
          :value="category"
          @change="$emit('update:category', $event.target.value)"
          aria-label="Фильтр по категории блюда"
        >
          <option value="">Все категории</option>
          <option value="Beef">Говядина</option>
          <option value="Chicken">Курица</option>
          <option value="Dessert">Десерты</option>
          <option value="Pasta">Паста</option>
          <option value="Seafood">Морепродукты</option>
          <option value="Vegetarian">Вегетарианское</option>
        </select>
      </div>
      <div class="col-md-6">
        <label for="difficultyFilter" class="visually-hidden">Фильтр по сложности</label>
        <select 
          class="form-select" 
          id="difficultyFilter" 
          :value="difficulty"
          @change="$emit('update:difficulty', $event.target.value)"
          aria-label="Фильтр по сложности приготовления"
        >
          <option value="Все">Все</option>
          <option value="Легко">Легко</option>
          <option value="Средне">Средне</option>
          <option value="Сложно">Сложно</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  search: String,
  category: String,
  difficulty: String
})

defineEmits(['update:search', 'update:category', 'update:difficulty', 'apply'])
</script>