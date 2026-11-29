<script setup lang="ts">
import { animate, stagger } from 'animejs'

const clinic = useClinic()
const items = clinic.services.items

// Without script every panel shows in order; after mount one is chosen at a time
const active = ref(0)
const mounted = ref(false)
const tabs = ref<HTMLButtonElement[]>([])
const panel = (n: number) => document.getElementById(`service-panel-${n}`)
let seq = 0

onMounted(() => {
  mounted.value = true
  // Скрытые панели с loading="lazy" не грузят фото: подгружаем заранее, чтобы смена была без пустого кадра
  items.forEach((item) => (new Image().src = item.image))
})

async function choose(i: number, focus = false) {
  const next = (i + items.length) % items.length
  if (focus) tabs.value[next]?.focus()
  if (next === active.value) return

  const token = ++seq
  const current = panel(active.value)
  if (current && !prefersReducedMotion()) {
    await animate(current, { opacity: 0, y: 12, duration: 260, ease: 'inQuad' })
    if (token !== seq) return // пока гасла панель, выбрали другую: побеждает последний клик
  }

  active.value = next
  await nextTick()
  // Быстрые клики могли оставить инлайн-стили гашения на любой панели
  items.forEach((_, n) => panel(n)?.removeAttribute('style'))

  const el = panel(next)
  if (!el || prefersReducedMotion()) return
  animate(el.querySelector('.panel__photo img')!, {
    opacity: [0, 1],
    scale: [1.06, 1],
    duration: 1100,
    ease: 'outExpo',
    onComplete: clearMotion,
  })
  animate(el.querySelectorAll('.panel__text > *'), {
    opacity: [0, 1],
    y: [16, 0],
    duration: 800,
    delay: stagger(70, { start: 120 }),
    ease: 'outExpo',
    onComplete: clearMotion,
  })
}

function onKey(e: KeyboardEvent, i: number) {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
  if (step) {
    e.preventDefault()
    choose(i + step, true)
  } else if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault()
    choose(e.key === 'Home' ? 0 : items.length - 1, true)
  }
}
</script>

<template>
  <section id="services" class="section section--gap services">
    <div class="container services__grid">
      <div class="services__head">
        <h2>{{ clinic.services.title }}</h2>
        <p class="services__sub">{{ clinic.services.subtitle }}</p>

        <div class="tabs ruled" role="tablist" aria-label="Направления лечения" aria-orientation="vertical">
          <button
            v-for="(item, i) in items"
            :id="`service-tab-${i}`"
            :key="item.title"
            ref="tabs"
            class="tab"
            type="button"
            role="tab"
            :aria-selected="i === active"
            :aria-controls="`service-panel-${i}`"
            :tabindex="i === active ? 0 : -1"
            @click="choose(i)"
            @keydown="onKey($event, i)"
          >
            {{ item.title }}
          </button>
        </div>
      </div>

      <div class="services__panels">
        <article
          v-for="(item, i) in items"
          :id="`service-panel-${i}`"
          :key="item.title"
          class="panel"
          role="tabpanel"
          :aria-labelledby="`service-tab-${i}`"
          :hidden="mounted && i !== active"
        >
          <div class="panel__photo" :data-slot="`service-${i + 1}`" :data-alt="`${item.title}: кабинет или работа врача MedStar`">
            <img :src="item.image" :alt="`${item.title} в MedStar`" width="1400" height="933" loading="lazy" />
          </div>
          <div class="panel__text">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <a class="link" :href="item.href">Записаться на приём</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  gap: var(--space-2xl) var(--gap-columns);
}

.services__sub {
  margin-top: var(--space-md);
  font-size: var(--text-lead);
  line-height: 1.45;
  color: var(--color-muted);
}

.tabs {
  display: grid;
  margin-top: var(--space-2xl);
}

.tab {
  display: block;
  width: 100%;
  min-height: 64px;
  padding: var(--space-md) 0;
  border: 0;
  border-top: var(--rule-hair) solid var(--color-rule);
  background: transparent;
  text-align: left;
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  font-size: clamp(1.125rem, 0.9vw + 0.75rem, 1.625rem);
  line-height: 1.2;
  white-space: nowrap;
  color: var(--color-muted);
  cursor: pointer;
  transition: color var(--dur-short) var(--ease-out);
}

.tab:first-child {
  border-top: 0;
}

.tab:hover {
  color: var(--color-ink);
}

.tab:active {
  color: var(--color-ink-2);
}

.tab[aria-selected='true'] {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.3em;
}

.tab:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.services__panels {
  display: grid;
  gap: var(--space-2xl);
}

.panel {
  display: grid;
  gap: var(--space-lg);
}

.panel__photo {
  aspect-ratio: 5 / 4;
  outline: 1px solid var(--color-scrim);
  outline-offset: -1px;
}

.panel__photo img {
  object-position: 50% 35%;
}

.panel__text {
  display: grid;
  gap: var(--space-sm);
  justify-items: start;
  max-width: 52ch;
}

.panel__text h3 {
  font-size: var(--text-title);
}

@media (min-width: 60rem) {
  .services__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: start;
  }

  .services__head {
    grid-column: 1 / span 5;
  }

  .services__panels {
    grid-column: 7 / -1;
  }

  .panel {
    grid-template-columns: minmax(0, 1fr);
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
