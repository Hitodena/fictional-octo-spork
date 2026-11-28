<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <section id="faq" class="section faq">
    <div class="container split">
      <div class="head">
        <h2>Частые вопросы</h2>
      </div>
      <div class="body ruled faq__list">
        <details v-for="item in clinic.seo.faq" :key="item.q">
          <summary>{{ item.q }}</summary>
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

summary::after {
  content: '+';
  flex-shrink: 0;
  font-family: var(--font-body);
  font-size: var(--text-xl);
  line-height: 1;
  color: var(--color-accent);
  transition: transform var(--dur-short) var(--ease-in-out);
}

details[open] summary::after {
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

/* the answer fades in; the height is never animated */
details::details-content {
  opacity: 0;
  transition: opacity var(--dur-long) var(--ease-out), content-visibility var(--dur-long) allow-discrete;
}

details[open]::details-content {
  opacity: 1;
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
