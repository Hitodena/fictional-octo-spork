<script setup lang="ts">
import { animate, stagger } from 'animejs'

const clinic = useClinic()
const open = ref(false)

// Пункты мобильного меню выезжают по очереди
watch(open, async (isOpen) => {
  if (!isOpen || prefersReducedMotion()) return
  await nextTick()
  animate('#mobile-menu nav a, #mobile-menu .mobile__phones a, #mobile-menu > .btn', {
    opacity: [0, 1],
    y: [-10, 0],
    duration: 600,
    delay: stagger(45),
    ease: 'outExpo',
    onComplete: clearMotion,
  })
})

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#prices', label: 'Цены' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#about', label: 'О клинике' },
  { href: '#contacts', label: 'Контакты' },
]

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

function closeMenu() {
  open.value = false
}
</script>


<template>
  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="container header__inner">
      <a class="brand" href="#top" :aria-label="`${clinic.brand.name}, наверх`" @click="closeMenu">
        <img :src="clinic.brand.logo" :alt="clinic.brand.name" width="140" height="40" />
      </a>

      <nav class="nav" aria-label="Основная навигация">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="header__phones">
        <a
          v-for="phone in clinic.contacts.phones"
          :key="phone.href"
          class="phone"
          :href="phone.href"
        >
          {{ phone.display }}
        </a>
      </div>

      <a class="btn header__cta" href="#booking">Записаться</a>

      <button
        class="burger"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Закрыть меню' : 'Открыть меню'"
        @click="open = !open"
      >
        <UiIcon :name="open ? 'close' : 'menu'" :size="24" />
      </button>
    </div>

    <div
      id="mobile-menu"
      class="mobile"
      :class="{ 'is-open': open }"
      :hidden="!open"
    >
      <nav aria-label="Мобильная навигация">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">
          {{ link.label }}
        </a>
      </nav>
      <div class="mobile__phones">
        <a
          v-for="phone in clinic.contacts.phones"
          :key="phone.href"
          class="link"
          :href="phone.href"
        >
          {{ phone.display }}
        </a>
      </div>
      <a class="btn" href="#booking" @click="closeMenu">Записаться</a>
    </div>
  </header>
</template>

<style scoped>
/* Slab: one full-width bar of paper-2, the ink rule appears once the page moves */
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky-nav);
  background: var(--color-paper-2);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  transition: border-color var(--dur-short) var(--ease-out);
}

.header.is-scrolled {
  border-bottom-color: var(--color-ink);
}

.header__inner {
  height: var(--nav-h);
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.brand {
  flex-shrink: 0;
  border-radius: 2px;
}

.brand img {
  height: 32px;
  width: auto;
}

.brand:focus-visible,
.nav a:focus-visible,
.phone:focus-visible,
.mobile nav a:focus-visible,
.burger:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 3px;
}

.nav {
  display: none;
  gap: var(--space-lg);
  margin-left: var(--space-xl);
}

.nav a,
.phone {
  font-size: var(--text-sm);
  color: var(--color-ink-2);
  white-space: nowrap;
  transition: color var(--dur-short) var(--ease-out);
}

.nav a:hover,
.phone:hover {
  color: var(--color-accent);
}

.nav a:active,
.phone:active {
  color: var(--color-ink);
}

.header__phones {
  display: none;
  gap: var(--space-lg);
  margin-left: auto;
}

.phone {
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
}

.header__cta {
  display: none;
  min-height: 44px;
}

.burger {
  margin-left: auto;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
}

.burger:active {
  color: var(--color-accent);
}

.mobile {
  display: grid;
  gap: var(--space-lg);
  padding: var(--space-md) var(--gutter) var(--space-lg);
  background: var(--color-paper-2);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.mobile nav {
  display: grid;
}

.mobile nav a {
  padding-block: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--display-weight);
  color: var(--color-ink);
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.mobile__phones {
  display: grid;
  gap: var(--space-xs);
}

@media (min-width: 60rem) {
  .nav,
  .header__phones {
    display: flex;
  }

  .header__cta {
    display: inline-flex;
  }

  .burger,
  .mobile {
    display: none !important;
  }
}

@media (min-width: 60rem) and (max-width: 75rem) {
  .header__phones .phone:first-child {
    display: none;
  }
}
</style>
