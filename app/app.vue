<template>
  <div>
    <a class="skip-link" href="#main">Перейти к содержимому</a>
    <AppHeader />
    <!-- Порядок по пути пациента: что лечим, сколько стоит, кто лечит, вопросы, запись, как добраться -->
    <main id="main">
      <SectionsHeroSection />
      <SectionsServicesSection />
      <SectionsPricesSection />
      <SectionsReviewsSection />
      <SectionsTeamSection />
      <SectionsAboutSection />
      <SectionsAdvantagesSection />
      <SectionsFaqSection />
      <SectionsBookingSection />
      <SectionsContactsSection />
    </main>
    <AppFooter />
    <div class="mobile-cta">
      <a class="btn" :href="clinic.contacts.phones[1]?.href ?? clinic.contacts.phones[0]?.href">
        <UiIcon name="phone" :size="18" /> Позвонить
      </a>
      <a class="btn btn--solid" href="#booking">Записаться</a>
    </div>
  </div>
</template>

<script setup lang="ts">
const clinic = useClinic()
const { seo, contacts, brand, reviews, services, prices } = clinic

// '139,60 – 210,00 руб.' → [139.6, 210]
const toNumbers = (price: string) => (price.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(',', '.')))
const allPrices = prices.groups.flatMap((g) => g.items.flatMap((i) => toNumbers(i.price)))
const fmt = (n: number) => String(n).replace('.', ',')

useHead({
  script: [
    {
      // Hallmark slots: swap in the clinic's own photos without touching the layout, drop a stand-in that fails to load
      tagPosition: 'bodyClose',
      innerHTML: "window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector('[data-slot=\"' + k + '\"]'); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } }; document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });",
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Dentist',
            '@id': `${seo.siteUrl}/#clinic`,
            name: brand.name,
            url: `${seo.siteUrl}/`,
            image: `${seo.siteUrl}${clinic.hero.image}`,
            logo: `${seo.siteUrl}${brand.logo}`,
            description: seo.description,
            telephone: contacts.phones.map((p) => p.href.replace('tel:', '')),
            email: contacts.email,
            priceRange: `${fmt(Math.min(...allPrices))}–${fmt(Math.max(...allPrices))} BYN`,
            currenciesAccepted: 'BYN',
            address: {
              '@type': 'PostalAddress',
              streetAddress: contacts.address.street.replace('ул. ', 'улица '),
              addressLocality: 'Минск',
              addressCountry: 'BY',
            },
            geo: { '@type': 'GeoCoordinates', latitude: seo.geo.lat, longitude: seo.geo.lng },
            hasMap: clinic.map.linkUrl,
            medicalSpecialty: 'Dentistry',
            areaServed: { '@type': 'City', name: 'Минск' },
            // Врачи с категориями: E-E-A-T для поиска и ИИ-ответов
            employee: clinic.team.members.map((m) => ({
              '@type': 'Person',
              name: m.name,
              jobTitle: m.description,
            })),
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:00',
              closes: '20:00',
            },
            sameAs: [reviews.yandexUrl, ...(clinic.social ?? []).map((s) => s.href)],
            knowsAbout: services.items.map((s) => s.title),
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: prices.title,
              itemListElement: prices.groups.map((g) => ({
                '@type': 'OfferCatalog',
                name: g.title,
                itemListElement: g.items.map((i) => {
                  const [min, max = min] = toNumbers(i.price)
                  return {
                    '@type': 'Offer',
                    itemOffered: { '@type': 'MedicalProcedure', name: i.name },
                    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'BYN', minPrice: min, maxPrice: max },
                  }
                }),
              })),
            },
          },
          {
            '@type': 'WebSite',
            '@id': `${seo.siteUrl}/#website`,
            url: `${seo.siteUrl}/`,
            name: brand.name,
            inLanguage: 'ru',
            publisher: { '@id': `${seo.siteUrl}/#clinic` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: seo.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      }),
    },
  ],
})
</script>
