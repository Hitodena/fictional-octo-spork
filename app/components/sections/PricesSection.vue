<script setup lang="ts">
const clinic = useClinic()
</script>

<template>
  <section id="prices" class="section section--paper-2 prices">
    <div class="container split">
      <div class="head">
        <h2>{{ clinic.prices.title }}</h2>
        <p>{{ clinic.prices.subtitle }}</p>
      </div>

      <div class="body">
        <div v-for="(group, gi) in clinic.prices.groups" :key="group.title" class="prices__group">
          <h3 :id="`prices-${gi + 1}`">{{ group.title }}</h3>
          <table class="prices__table" :aria-labelledby="`prices-${gi + 1}`">
            <thead>
              <tr>
                <th scope="col">Услуга</th>
                <th scope="col" class="num">Стоимость</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in group.items" :key="item.name">
                <th scope="row">
                  {{ item.name }}
                  <small v-if="item.hint">{{ item.hint }}</small>
                </th>
                <td class="num">{{ item.price }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="prices__foot">
          <p class="label">{{ clinic.prices.note }}</p>
          <a class="btn" href="#booking">Узнать точную стоимость</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.prices__group + .prices__group {
  margin-top: var(--space-2xl);
}

.prices__group h3 {
  margin-bottom: var(--space-sm);
  font-size: var(--text-xl);
}

.prices__table {
  width: 100%;
  border-collapse: collapse;
  border-top: var(--rule-head) solid var(--color-ink);
}

.prices__table thead th {
  padding: var(--space-sm) 0;
  font-size: var(--text-sm);
  font-weight: 400;
  color: var(--color-muted);
  text-align: left;
  white-space: nowrap;
}

.prices__table thead .num {
  text-align: right;
}

.prices__table tbody tr {
  border-top: var(--rule-hair) solid var(--color-rule);
}

.prices__table tbody th {
  padding: var(--space-md) var(--space-lg) var(--space-md) 0;
  text-align: left;
  font-family: var(--font-display);
  font-weight: var(--serif-small);
  font-size: var(--text-lg);
  line-height: 1.3;
  color: var(--color-ink);
}

.prices__table small {
  display: block;
  margin-top: var(--space-2xs);
  max-width: 52ch;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.45;
  color: var(--color-muted);
}

.prices__table td {
  padding-block: var(--space-md);
  text-align: right;
  vertical-align: top;
  white-space: nowrap;
  font-size: var(--text-lg);
  color: var(--color-ink);
}

.prices__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.prices__foot .label {
  max-width: 44ch;
}

h2 {
  overflow-wrap: break-word;
  min-width: 0;
}

/* Phones: the price drops under the service name, no column to squeeze */
@media (max-width: 40rem) {
  .prices__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .prices__table tbody tr {
    display: grid;
    gap: var(--space-2xs);
    padding-block: var(--space-md);
  }

  .prices__table tbody th,
  .prices__table td {
    padding: 0;
    font-size: var(--text-md);
  }

  .prices__table tbody th {
    font-size: var(--text-lg);
  }

  .prices__table td {
    text-align: left;
    white-space: normal;
    color: var(--color-accent);
  }
}
</style>
