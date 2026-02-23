<template>
  <section aria-labelledby="ingredients-heading">
    <h2 id="ingredients-heading" class="h5 mt-4">
      <svg class="icon" aria-hidden="true">
        <use href="images/sprite.svg#icon-book"></use>
      </svg>
      Ингредиенты
    </h2>
    <ul class="list-unstyled">
      <li v-for="(ingredient, index) in ingredients" :key="index">
        <span class="ingredient-name">{{ ingredient.name }}</span> - 
        <span class="ingredient-measure">{{ ingredient.measure }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
defineProps({
  ingredients: {
    type: Array,
    required: true
  }
})
</script>