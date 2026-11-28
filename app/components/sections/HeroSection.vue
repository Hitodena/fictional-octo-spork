<script setup lang="ts">
const clinic = useClinic()
const [rating, ratings] = clinic.hero.trust
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero__grid">
      <div class="hero__text">
        <h1>{{ clinic.hero.headline }}</h1>
        <p class="lead">{{ clinic.hero.subheadline }}</p>
        <div class="hero__actions">
          <a class="btn" href="#booking">{{ clinic.hero.ctaPrimary }}</a>
          <a class="link" href="#prices">{{ clinic.hero.ctaSecondary }}</a>
        </div>
      </div>

      <figure class="print stock">
        <div class="print__photo" data-slot="hero" data-alt="Пациент в кресле MedStar, тёплый дневной свет">
          <img
            :src="clinic.hero.image"
            :alt="clinic.hero.imageAlt"
            fetchpriority="high"
            width="1920"
            height="1280"
          />
        </div>
        <figcaption class="print__label">
          <span>
            <strong>{{ clinic.contacts.address.street }}</strong><br />
            {{ clinic.hero.eyebrow }}
          </span>
          <a
            v-if="rating && ratings"
            class="print__rating"
            :href="clinic.reviews.yandexUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Открыть отзывы на Яндекс Картах"
          >
            <strong>{{ rating.value }}</strong> {{ rating.label }}<br />
            {{ ratings.value }} {{ ratings.label }}
          </a>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
/* Stage: the head on five columns, the print on seven, under the still air */
.hero {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  min-height: calc(100dvh - var(--nav-h));
  padding-block: var(--space-2xl);
  background:
    var(--air-2) 70% 30% / 140% 140% no-repeat,
    var(--air) center / cover no-repeat,
    var(--color-paper);
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: var(--grain);
  background-size: 180px;
  opacity: 0.16;
  mix-blend-mode: multiply;
  pointer-events: none;
}

.hero__grid {
  display: grid;
  gap: var(--space-xl);
  align-items: center;
}

.hero__text {
  animation: settle 0.6s var(--ease-out) both;
}

.hero h1 {
  /* «стоматология» is the longest word: the head is sized so it never breaks inside it */
  max-width: 20ch;
  font-size: clamp(2.25rem, 3.6vw + 0.5rem, 3.75rem);
  line-height: 1.04;
  overflow-wrap: break-word;
  min-width: 0;
  text-wrap: balance;
}

.hero .lead {
  margin-top: var(--space-lg);
  max-width: 30ch;
  color: var(--color-ink-2);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md) var(--space-xl);
  margin-top: var(--space-xl);
}

/* The print: the photograph on a cotton mat, its wall label beneath */
.print {
  margin: 0;
  padding: var(--space-lg) var(--space-lg) var(--space-md);
  animation: settle 0.6s var(--ease-out) 80ms both;
}

.print::before {
  inset: var(--space-sm);
}

.print__photo {
  aspect-ratio: 4 / 3;
  outline: 1px solid var(--color-scrim);
  outline-offset: -1px;
}

.print__photo img {
  object-position: 30% 40%;
}

.print__label {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: var(--space-lg);
  padding-top: var(--space-md);
  font-size: var(--text-sm);
  line-height: 1.45;
  color: var(--color-pencil);
  text-shadow: 0 1px 0 var(--lit);
}

.print__label strong {
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  font-size: var(--text-md);
  color: var(--color-ink);
}

/* the pencilled edition: a blank rule for the hand before the address */
.print__label > span strong::before {
  content: '';
  display: inline-block;
  width: 3em;
  margin-right: var(--space-xs);
  border-bottom: var(--rule-hair) solid var(--color-pencil);
  vertical-align: 0.2em;
}

.print__rating {
  text-align: right;
  border-radius: 2px;
  transition: color var(--dur-short) var(--ease-out);
}

.print__rating:hover,
.print__rating:hover strong {
  color: var(--color-accent);
}

.print__rating:active {
  color: var(--color-ink);
}

.print__rating:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 3px;
}

@keyframes settle {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@media (min-width: 60rem) {
  .hero__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 7fr);
    gap: var(--space-3xl);
  }
}

@media (max-width: 59.99rem) {
  .hero {
    min-height: 0;
    padding-block: var(--space-xl);
  }

  .hero__actions {
    margin-top: var(--space-lg);
  }
}

@media (max-width: 40rem) {
  .print {
    padding: var(--space-md) var(--space-md) var(--space-sm);
  }

  .print::before {
    inset: var(--space-xs);
  }

  .print__label {
    flex-direction: column;
    align-items: start;
    gap: var(--space-xs);
  }

  .print__rating {
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__text,
  .print {
    animation: none;
  }
}
</style>
