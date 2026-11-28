<script setup lang="ts">
import { animate } from 'animejs'

const clinic = useClinic()

// Ответ проявляется сдвигом и прозрачностью (без анимации высоты), закрытие дожидается затухания
async function toggle(e: MouseEvent) {
  const details = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement
  const answer = details.querySelector('p')
  const mark = details.querySelector('.mark')
  if (!answer || prefersReducedMotion()) return
  e.preventDefault()

  if (details.open) {
    if (mark) animate(mark, { rotate: [45, 0], duration: 360, ease: 'inOutQuad', onComplete: clearMotion })
    await animate(answer, { opacity: 0, y: -6, duration: 220, ease: 'inQuad' })
    details.open = false
    clearMotion(answer)
  } else {
    details.open = true
    if (mark) animate(mark, { rotate: [0, 45], duration: 420, ease: 'outExpo', onComplete: clearMotion })
    animate(answer, { opacity: [0, 1], y: [-10, 0], duration: 700, ease: 'outExpo', onComplete: clearMotion })
  }
}
</script>

<template>
  <section id="faq" class="section faq">
    <div class="container split">
      <div class="head">
        <h2>Частые вопросы</h2>
      </div>
      <div class="body ruled faq__list">
        <details v-for="item in clinic.seo.faq" :key="item.q">
          <summary @click="toggle">{{ item.q }}<span class="mark" aria-hidden="true">+</span></summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
summary {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-lg);
  min-height: 72px;
  padding-block: var(--space-lg);
  list-style: none;
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  font-size: var(--text-title);
  line-height: 1.25;
  color: var(--color-ink);
  transition: color var(--dur-short) var(--ease-out);
}

summary::-webkit-details-marker {
  display: none;
}

.mark {
  flex-shrink: 0;
  font-family: var(--font-body);
  font-size: var(--text-xl);
  line-height: 1;
  color: var(--color-accent);
}

details[open] .mark {
  transform: rotate(45deg);
}

summary:hover {
  color: var(--color-accent);
}

summary:active {
  color: var(--color-ink-2);
}

summary:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

details p {
  max-width: 62ch;
  padding-bottom: var(--space-lg);
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
