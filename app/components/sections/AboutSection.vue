<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <section id="about" class="section section--gap about">
    <div class="container about__grid">
      <div class="about__text">
        <h2>{{ clinic.about.title }}</h2>
        <p class="dropcap">{{ clinic.about.text }}</p>
        <p class="about__years" aria-label="Опыт клиники">
          <strong>{{ clinic.about.years }}</strong>
          <span class="label">{{ clinic.about.yearsLabel }}</span>
        </p>
        <p class="about__tagline">{{ clinic.brand.tagline }}</p>
      </div>

      <figure class="about__figure">
        <div class="about__photo" data-slot="about" data-alt="Кабинет MedStar на Московской, 12, дневной свет">
          <img
            :src="clinic.about.image"
            :alt="clinic.about.imageAlt"
            width="1400"
            height="933"
            loading="lazy"
          />
        </div>
        <figcaption class="label">
          <strong>{{ clinic.about.imageAlt }}</strong>, {{ clinic.contacts.address.street }}
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.about__grid {
  display: grid;
  gap: var(--space-2xl) var(--gap-columns);
  align-items: center;
}

.about__text {
  display: grid;
  gap: var(--space-lg);
}

.about__text .dropcap {
  max-width: 62ch;
}

.about__years {
  display: flex;
  align-items: baseline;
  gap: var(--space-md);
  padding-top: var(--space-lg);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.about__years strong {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: var(--text-display-s);
  line-height: 1;
  color: var(--color-ink);
}

.about__tagline {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  color: var(--color-ink);
}

.about__figure {
  margin: 0;
}

.about__photo {
  aspect-ratio: 4 / 5;
  outline: 1px solid var(--color-scrim);
  outline-offset: -1px;
}

.about__photo img {
  object-position: 62% 50%;
}

.about__figure figcaption {
  margin-top: var(--space-sm);
}

@media (min-width: 60rem) {
  .about__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .about__text {
    grid-column: 1 / span 5;
  }

  .about__figure {
    grid-column: 7 / -1;
  }

  .about__photo {
    aspect-ratio: 4 / 3;
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
