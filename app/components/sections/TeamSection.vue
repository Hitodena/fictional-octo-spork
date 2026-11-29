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

      <ul class="body team__list">
        <li v-for="(member, i) in clinic.team.members" :key="member.name" class="member">
          <div class="member__photo" :data-slot="`doctor-${i + 1}`" :data-alt="`Портрет: ${member.name}`">
            <img :src="member.photo" :alt="`${member.name}, ${member.description.toLowerCase()} MedStar`" width="560" height="374" loading="lazy" />
          </div>
          <h3>{{ member.name }}</h3>
          <p class="member__role">{{ member.role }}</p>
          <p v-if="member.description !== member.role" class="member__desc">{{ member.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.team__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xl) var(--gap-columns);
  margin: 0;
  padding: 0;
  list-style: none;
}

.member {
  display: grid;
  align-content: start;
  gap: var(--space-2xs);
}

.member__photo {
  aspect-ratio: 4 / 5;
  margin-bottom: var(--space-sm);
  outline: 1px solid var(--color-scrim);
  outline-offset: -1px;
}

.member__photo img {
  object-position: 50% 30%;
}

.member h3 {
  font-size: var(--text-xl);
}

.member__role {
  color: var(--color-ink);
}

.member__desc {
  font-size: var(--text-sm);
  color: var(--color-muted);
  max-width: 32ch;
}

@media (min-width: 60rem) {
  .team__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
