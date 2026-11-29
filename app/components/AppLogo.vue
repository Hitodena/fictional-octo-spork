<script setup lang="ts">
// Wordmark: название клиники в лицевом шрифте, «Star» в фирменном цвете.
// Каждая буква в своём span: на открытии сайта буквы поднимаются из маски (plugins/motion.client.ts)
const props = withDefaults(defineProps<{ size?: 'nav' | 'mast' }>(), { size: 'nav' })
const clinic = useClinic()
const name = clinic.brand.name
const split = name.search(/[A-ZА-Я](?=[^A-ZА-Я]*$)/) // «MedStar» → «Med» + «Star»
const parts = split > 0 ? [name.slice(0, split), name.slice(split)] : [name, '']
</script>

<template>
  <span class="wordmark" :class="`wordmark--${props.size}`" role="img" :aria-label="name">
    <span class="wordmark__a" aria-hidden="true">
      <span v-for="(ch, i) in parts[0]" :key="`a${i}`" class="wm-ch">{{ ch }}</span>
    </span>
    <span v-if="parts[1]" class="wordmark__b" aria-hidden="true">
      <span v-for="(ch, i) in parts[1]" :key="`b${i}`" class="wm-ch">{{ ch }}</span>
    </span>
  </span>
</template>

<style scoped>
.wordmark {
  display: inline-flex;
  align-items: baseline;
  /* маска для подъёма букв; небольшой запас, чтобы не резать засечки */
  overflow: clip;
  padding-block: 0.08em;
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  letter-spacing: -0.012em;
  line-height: 1;
  color: var(--color-ink);
  white-space: nowrap;
}

.wordmark__b {
  color: var(--color-accent);
}

.wm-ch {
  display: inline-block;
}

.wordmark--nav {
  font-size: 1.5rem;
}

.wordmark--mast {
  font-size: clamp(3rem, 7vw, 5.5rem);
  font-weight: var(--display-weight);
  letter-spacing: -0.025em;
}
</style>
