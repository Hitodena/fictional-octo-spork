<script setup lang="ts">
const clinic = useClinic()

const messengerMeta: Record<string, { className: string }> = {
  telegram: { className: 'is-telegram' },
  whatsapp: { className: 'is-whatsapp' },
  viber: { className: 'is-viber' },
}

</script>

<template>
  <section id="contacts" class="section section--gap contacts">
    <div class="container contacts__grid">
      <div class="contacts__info">
        <h2>Контакты</h2>

        <table class="hours">
          <caption class="label">Время работы</caption>
          <tbody>
            <tr
              v-for="row in clinic.contacts.hours"
              :key="row.days"
              :class="{ 'is-closed': row.time === 'Выходной' }"
            >
              <th scope="row">{{ row.days }}</th>
              <td class="num">{{ row.time }}</td>
            </tr>
          </tbody>
        </table>

        <div class="block">
          <h3>Адрес клиники</h3>
          <p class="address">{{ clinic.contacts.address.street }}<br />{{ clinic.contacts.address.city }}</p>
          <p v-if="clinic.contacts.address.metro" class="label">{{ clinic.contacts.address.metro }}</p>
          <p class="label">{{ clinic.contacts.address.country }}</p>
        </div>

        <div class="block">
          <h3>Связаться с нами</h3>
          <a
            v-for="phone in clinic.contacts.phones"
            :key="phone.href"
            class="link"
            :href="phone.href"
          >
            {{ phone.display }}
          </a>
          <a class="link" :href="`mailto:${clinic.contacts.email}`">{{ clinic.contacts.email }}</a>
        </div>

        <div v-if="clinic.contacts.messengers.items.length" class="block messengers" aria-label="Мессенджеры">
          <h3>{{ clinic.contacts.messengers.title }}</h3>
          <p class="label">{{ clinic.contacts.messengers.subtitle }}</p>
          <div class="messengers__links">
            <a
              v-for="item in clinic.contacts.messengers.items"
              :key="item.id"
              class="btn messenger"
              :class="messengerMeta[item.id]?.className"
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              <UiIcon :name="item.id" :size="20" />
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>

      <div v-if="clinic.map.provider !== 'none' && clinic.map.embedUrl" class="map">
        <iframe
          title="Карта клиники"
          :src="clinic.map.embedUrl"
          :style="{ height: `${clinic.map.height}px` }"
          loading="eager"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        />
        <a class="link map__link" :href="clinic.map.linkUrl" target="_blank" rel="noopener noreferrer">
          Как добраться: открыть в Яндекс Картах
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contacts__grid {
  display: grid;
  gap: var(--space-2xl) var(--gap-columns);
}

.contacts__info {
  display: grid;
  align-content: start;
  gap: var(--space-xl);
}

/* Timetable under the ink rule; a closed day is muted, never struck through */
.hours {
  width: 100%;
  border-collapse: collapse;
  border-top: var(--rule-head) solid var(--color-ink);
}

.hours caption {
  caption-side: top;
  padding-bottom: var(--space-sm);
  text-align: left;
}

.hours tr + tr {
  border-top: var(--rule-hair) solid var(--color-rule);
}

.hours th {
  padding: var(--space-md) var(--space-md) var(--space-md) 0;
  text-align: left;
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  font-size: var(--text-lg);
  color: var(--color-ink);
}

.hours td {
  text-align: right;
  white-space: nowrap;
  font-size: var(--text-lg);
  color: var(--color-ink);
}

.hours .is-closed th,
.hours .is-closed td {
  color: var(--color-muted);
}

.block {
  display: grid;
  justify-items: start;
  gap: var(--space-2xs);
}

.block h3 {
  margin-bottom: var(--space-xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.address {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: var(--text-2xl);
  line-height: 1.15;
  color: var(--color-ink);
}

.messengers__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

.map iframe {
  display: block;
  width: 100%;
  border: 0;
  background: var(--color-paper-2);
  outline: 1px solid var(--color-scrim);
  outline-offset: -1px;
}

.map__link {
  display: inline-block;
  margin-top: var(--space-md);
}

@media (min-width: 60rem) {
  .contacts__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .contacts__info {
    grid-column: 1 / span 4;
  }

  .map {
    grid-column: 6 / -1;
  }
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
