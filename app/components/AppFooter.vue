<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__mast">
        <img :src="clinic.brand.logo" :alt="clinic.brand.name" width="140" height="40" class="logo" />
        <p class="footer__tagline">{{ clinic.brand.tagline }}</p>
      </div>

      <div class="footer__cols">
        <div>
          <h3>Навигация</h3>
          <a href="#about">О клинике</a>
          <a href="#services">Услуги</a>
          <a href="#booking">Запись</a>
          <a href="#contacts">Контакты</a>
        </div>

        <div>
          <h3>Контакты</h3>
          <a
            v-for="phone in clinic.contacts.phones"
            :key="phone.href"
            :href="phone.href"
          >
            {{ phone.display }}
          </a>
          <a :href="`mailto:${clinic.contacts.email}`">{{ clinic.contacts.email }}</a>
        </div>

        <div>
          <h3>Адрес</h3>
          <p>{{ clinic.contacts.address.full }}</p>
        </div>
      </div>

      <p class="footer__copy">{{ clinic.footerNote }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: var(--space-3xl) var(--space-xl);
  background: var(--color-paper-3);
  border-top: var(--rule-head) solid var(--color-ink);
}

.footer__mast {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-lg);
  padding-bottom: var(--space-2xl);
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.logo {
  height: clamp(48px, 6vw, 80px);
  width: auto;
}

.footer__tagline {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: var(--text-2xl);
  color: var(--color-ink);
}

.footer__cols {
  display: grid;
  gap: var(--space-xl) var(--gap-columns);
  padding-block: var(--space-xl);
}

.footer__cols > div {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--space-xs);
}

.footer h3 {
  margin-bottom: var(--space-2xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 400;
  letter-spacing: 0;
  color: var(--color-muted);
}

.footer__cols a,
.footer__cols p {
  color: var(--color-ink);
  max-width: 34ch;
  border-radius: 2px;
  transition: color var(--dur-short) var(--ease-out);
}

.footer__cols a:hover {
  color: var(--color-accent);
}

.footer__cols a:active {
  color: var(--color-ink-2);
}

.footer__cols a:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.footer__copy {
  font-size: var(--text-sm);
  color: var(--color-muted);
}

@media (min-width: 48rem) {
  .footer__cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
