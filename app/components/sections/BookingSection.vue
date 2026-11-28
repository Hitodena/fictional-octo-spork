<script setup lang="ts">
import { animate } from 'animejs'

const clinic = useClinic()

const form = reactive({
  name: '',
  phone: '',
  service: '',
  comment: '',
})

const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const errorMsg = ref('')
const feedback = ref<HTMLElement>()

// Сообщение формы (ошибка или «письмо открыто») проявляется, а не появляется скачком
watch(status, async (s) => {
  if ((s !== 'error' && s !== 'success') || prefersReducedMotion()) return
  await nextTick()
  if (feedback.value) {
    animate(feedback.value, { opacity: [0, 1], y: [6, 0], duration: 500, ease: 'outExpo', onComplete: clearMotion })
  }
})

async function onSubmit() {
  errorMsg.value = ''
  if (!form.name.trim() || !form.phone.trim()) {
    status.value = 'error'
    errorMsg.value = 'Укажите имя и телефон'
    return
  }

  status.value = 'loading'

  try {
    if (clinic.booking.submitMode === 'mailto') {
      const subject = encodeURIComponent(`Запись: ${form.name}`)
      const body = encodeURIComponent(
        `Имя: ${form.name}\nТелефон: ${form.phone}\nУслуга: ${form.service || '-'}\nКомментарий: ${form.comment || '-'}`,
      )
      window.location.href = `mailto:${clinic.contacts.email}?subject=${subject}&body=${body}`
    } else if (clinic.booking.submitMode === 'console') {
      // eslint-disable-next-line no-console
      console.log('Booking request', { ...form })
    }
    // telegram: подключите свой API endpoint / server route при необходимости

    await new Promise((r) => setTimeout(r, 400))
    status.value = 'success'
    form.name = ''
    form.phone = ''
    form.service = ''
    form.comment = ''
  } catch {
    status.value = 'error'
    errorMsg.value = 'Не удалось отправить заявку. Позвоните нам напрямую.'
  }
}
</script>

<template>
  <section id="booking" class="section section--gap section--paper-2 booking">
    <div class="container booking__grid">
      <div class="booking__intro">
        <h2>{{ clinic.booking.title }}</h2>
        <p class="lead">{{ clinic.booking.subtitle }}</p>
        <ul class="booking__phones">
          <li v-for="phone in clinic.contacts.phones" :key="phone.href">
            <span class="label">{{ phone.label }}</span>
            <a class="link" :href="phone.href">{{ phone.display }}</a>
          </li>
        </ul>
      </div>

      <form class="card stock" novalidate @submit.prevent="onSubmit">
        <p class="card__house" aria-hidden="true">{{ clinic.brand.name }}</p>

        <div class="field">
          <label for="name">Имя</label>
          <input id="name" v-model="form.name" type="text" name="name" autocomplete="name" required />
        </div>

        <div class="field">
          <label for="phone">Телефон</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            name="phone"
            inputmode="tel"
            autocomplete="tel"
            placeholder="+375 __ ___-__-__"
            required
          />
        </div>

        <div class="field">
          <label for="service">Услуга</label>
          <select id="service" v-model="form.service" name="service">
            <option value="">Выберите услугу</option>
            <option v-for="s in clinic.services.items" :key="s.title" :value="s.title">
              {{ s.title }}
            </option>
          </select>
        </div>

        <div class="field">
          <label for="comment">Комментарий</label>
          <textarea id="comment" v-model="form.comment" name="comment" rows="3" />
        </div>

        <p ref="feedback" class="feedback" :class="{ 'feedback--error': status === 'error' }" aria-live="polite">
          <span v-if="status === 'error'" role="alert">{{ errorMsg }}</span>
          <template v-else-if="status === 'success'">
            {{
              clinic.booking.submitMode === 'mailto'
                ? 'Открылось письмо с заявкой. Отправьте его, и администратор перезвонит.'
                : clinic.booking.successMessage
            }}
          </template>
        </p>

        <button
          class="btn card__submit"
          type="submit"
          :disabled="status === 'loading'"
          :aria-busy="status === 'loading'"
        >
          {{ status === 'loading' ? 'Отправка…' : clinic.booking.submitLabel }}
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.booking__grid {
  display: grid;
  gap: var(--space-2xl) var(--gap-columns);
  align-items: center;
}

.booking__intro .lead {
  margin-top: var(--space-md);
  color: var(--color-ink-2);
  max-width: 36ch;
}

.booking__phones {
  display: grid;
  gap: var(--space-md);
  margin: var(--space-xl) 0 0;
  padding: 0;
  list-style: none;
}

.booking__phones li {
  display: grid;
  gap: var(--space-2xs);
}

.booking__phones .link {
  justify-self: start;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-variant-numeric: tabular-nums;
}

/* The booking as a letterpress card: the house name pressed, ruled lines to write on */
.card {
  display: grid;
  gap: var(--space-lg);
  padding: var(--space-2xl) var(--space-xl) var(--space-xl);
  text-shadow: 0 1px 0 var(--lit);
}

.card > * {
  position: relative;
}

/* the mat belongs to the hero print alone; the card keeps its cotton and light */
.card::before {
  display: none;
}

.card__house {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--display-weight);
  color: var(--color-ink-2);
}

.field {
  display: grid;
  gap: var(--space-2xs);
}

label {
  font-size: var(--text-sm);
  color: var(--color-muted);
}

input,
select,
textarea {
  width: 100%;
  min-height: 52px;
  padding: var(--space-xs) var(--space-2xs);
  border: 0;
  border-bottom: var(--rule-hair) solid var(--color-muted);
  border-radius: 0;
  background: transparent;
  color: var(--color-ink);
  font-size: var(--text-md);
  outline: 2px solid transparent;
  outline-offset: 0;
}

select {
  appearance: none;
  cursor: pointer;
}

textarea {
  min-height: 96px;
  resize: vertical;
}

input::placeholder {
  color: var(--color-pencil);
}

input:hover,
select:hover,
textarea:hover {
  border-bottom-color: var(--color-ink);
}

input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline-color: var(--color-focus);
}

input[aria-invalid='true'] {
  border-bottom-color: var(--color-error);
}

input:disabled,
select:disabled,
textarea:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.feedback {
  min-height: 1lh;
  font-size: var(--text-sm);
  color: var(--color-success);
}

.feedback--error {
  color: var(--color-error);
}

.card__submit {
  justify-self: start;
}

.card__submit[aria-busy='true'] {
  cursor: progress;
}

@media (min-width: 60rem) {
  .booking__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .booking__intro {
    grid-column: 1 / span 5;
  }

  .card {
    grid-column: 7 / -1;
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
