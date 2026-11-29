<script setup lang="ts">
const clinic = useClinic()
const [lead, ...rest] = clinic.reviews.items
</script>

<template>
  <section id="reviews" class="section section--gap reviews">
    <div class="container split">
      <div class="head">
        <h2>{{ clinic.reviews.title }}</h2>
        <a
          class="score"
          :href="clinic.reviews.yandexUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong class="score__value" :data-count="clinic.reviews.rating">{{ clinic.reviews.rating }}</strong>
          <span class="stars" aria-hidden="true">
            <UiIcon v-for="n in 5" :key="n" name="star" :size="16" />
          </span>
          <span class="label">
            {{ clinic.reviews.ratingCount }} оценки<br />
            {{ clinic.reviews.reviewCount }} отзывов на Яндекс Картах
          </span>
        </a>
      </div>

      <div class="body">
        <figure v-if="lead" class="quote quote--lead">
          <blockquote>
            <p>«{{ lead.text }}»</p>
          </blockquote>
          <figcaption>
            <span class="stars" :aria-label="`Оценка ${lead.rating} из 5`">
              <UiIcon v-for="n in lead.rating" :key="n" name="star" :size="16" />
            </span>
            <span><strong>{{ lead.name }}</strong>, <time>{{ lead.date }}</time></span>
          </figcaption>
        </figure>

        <div class="quotes">
          <figure v-for="item in rest" :key="item.name" class="quote">
            <blockquote>
              <p>«{{ item.text }}»</p>
            </blockquote>
            <figcaption>
              <span class="stars" :aria-label="`Оценка ${item.rating} из 5`">
                <UiIcon v-for="n in item.rating" :key="n" name="star" :size="16" />
              </span>
              <span><strong>{{ item.name }}</strong>, <time>{{ item.date }}</time></span>
            </figcaption>
          </figure>
        </div>

        <div class="widget">
          <iframe
            title="Все отзывы о MedStar на Яндекс Картах"
            :src="clinic.reviews.widgetUrl"
            loading="lazy"
          />
        </div>

        <div class="reviews__actions">
          <a class="btn" href="#booking">Записаться к этим врачам</a>
          <a
            class="link"
            :href="clinic.reviews.yandexUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Все {{ clinic.reviews.reviewCount }} отзывов на Яндекс Картах
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.score {
  display: grid;
  justify-items: start;
  gap: var(--space-xs);
  margin-top: var(--space-xl);
  border-radius: 2px;
}

.score__value {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: clamp(5rem, 8vw, 8.5rem);
  line-height: 0.9;
  letter-spacing: var(--tracking-statement);
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
  transition: color var(--dur-short) var(--ease-out);
}

.score:hover .score__value {
  color: var(--color-accent);
}

.score:active .score__value {
  color: var(--color-ink-2);
}

.score:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 4px;
}

.stars {
  display: inline-flex;
  gap: var(--space-2xs);
  color: var(--color-accent);
}

.quote {
  margin: 0;
}

.quote blockquote {
  margin: 0;
}

.quote p {
  max-width: 60ch;
  hanging-punctuation: first;
}

.quote--lead p {
  font-family: var(--font-display);
  font-weight: var(--statement-weight);
  font-size: clamp(var(--text-lg), 2vw + 0.75rem, var(--text-2xl));
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--color-ink);
  max-width: 34ch;
}

.quote figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
  margin-top: var(--space-md);
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.quote figcaption strong {
  font-weight: 400;
  color: var(--color-ink);
}

.quotes {
  display: grid;
  gap: var(--space-xl) var(--gap-columns);
  margin-top: var(--space-2xl);
  padding-top: var(--space-xl);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.widget {
  margin-top: var(--space-2xl);
  border-top: var(--rule-head) solid var(--color-ink);
  padding-top: var(--space-lg);
}

.widget iframe {
  display: block;
  width: 100%;
  height: 560px;
  border: 0;
  background: var(--color-card);
}

.reviews__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md) var(--space-xl);
  margin-top: var(--space-xl);
}

@media (min-width: 48rem) {
  .quotes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
