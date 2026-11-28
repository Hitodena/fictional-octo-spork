<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <section id="team" class="section team">
    <div class="container split">
      <div class="head">
        <h2>{{ clinic.team.title }}</h2>
        <p>{{ clinic.team.subtitle }}</p>
      </div>

      <ul class="body ruled team__list">
        <li v-for="member in clinic.team.members" :key="member.name" class="member">
          <h3>{{ member.name }}</h3>
          <p class="member__role">{{ member.role }}</p>
          <p class="member__desc">{{ member.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.member {
  display: grid;
  gap: var(--space-2xs) var(--gap-columns);
  padding-block: var(--space-lg);
}

.member h3 {
  font-size: var(--text-title);
}

.member__role {
  color: var(--color-ink);
}

.member__desc {
  font-size: var(--text-sm);
  color: var(--color-muted);
  max-width: 44ch;
}

@media (min-width: 48rem) {
  .member {
    grid-template-columns: minmax(0, 5fr) minmax(0, 2fr) minmax(0, 5fr);
    align-items: baseline;
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
