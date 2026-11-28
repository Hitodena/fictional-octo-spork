<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <section id="advantages" class="section section--paper-2 advantages">
    <div class="container split">
      <div class="head">
        <h2>{{ clinic.advantages.title }}</h2>
      </div>

      <ol class="body ruled advantages__list">
        <li v-for="item in clinic.advantages.items" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.advantages__list li {
  display: grid;
  gap: var(--space-xs) var(--gap-columns);
  padding-block: var(--space-lg);
}

.advantages__list h3 {
  font-size: var(--text-title);
}

.advantages__list p {
  max-width: 48ch;
}

@media (min-width: 48rem) {
  .advantages__list li {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: baseline;
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
