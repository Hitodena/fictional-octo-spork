import { animate, stagger, utils } from 'animejs'

/**
 * Движение страницы на anime.js: одинаково в Chrome и Firefox, только transform и opacity.
 * - загрузка: шапка и первый экран проявляются после загрузки шрифтов (без скачка начертаний);
 * - секции: блоки и списки мягко поднимаются при появлении в окне, один раз;
 * - фото: при появлении «оседают» из лёгкого увеличения;
 * - числа с data-count считаются до значения из разметки.
 * При prefers-reduced-motion ничего не двигается, контент сразу виден.
 */

const EASE = 'outExpo'

// Списки, элементы которых появляются по очереди внутри своей секции
const STAGGER = [
  '.ruled > *',
  '.prices__table tbody tr',
  '.quotes > *',
  '.booking__phones > li',
  '.card > .field',
  '.footer__cols > *',
].join(',')

export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  const release = () => root.classList.remove('motion-pending')

  if (prefersReducedMotion()) {
    release()
    return
  }

  nuxtApp.hook('app:mounted', async () => {
    // Ждём шрифты (не дольше 700 мс): иначе заголовок сменит начертание посреди анимации
    await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 700))])
    intro(release)
    revealSections()
  })
})

function intro(release: () => void) {
  const header = document.querySelector('.header')
  const text = document.querySelectorAll('[data-hero="text"] > *')
  const print = document.querySelector('[data-hero="print"]')
  const photo = print?.querySelector('img')

  // Ставим начальное состояние инлайном и только потом снимаем CSS-класс: так нет кадра со вспышкой
  utils.set([header, ...text, print].filter(Boolean) as Element[], { opacity: 0 })
  release()

  if (header) animate(header, { opacity: [0, 1], y: [-12, 0], duration: 800, ease: EASE, onComplete: clearMotion })
  animate(text, {
    opacity: [0, 1],
    y: [28, 0],
    duration: 1100,
    delay: stagger(110, { start: 120 }),
    ease: EASE,
    onComplete: clearMotion,
  })
  if (print) {
    animate(print, { opacity: [0, 1], y: [36, 0], scale: [0.985, 1], duration: 1300, delay: 260, ease: EASE, onComplete: clearMotion })
  }
  if (photo) animate(photo, { scale: [1.08, 1], duration: 2200, delay: 260, ease: 'outQuart', onComplete: clearMotion })
}

function revealSections() {
  const sections = [...document.querySelectorAll<HTMLElement>('main > section:not(#top), .footer')]
  const pending = new Map<Element, () => void>()

  for (const section of sections) {
    // Секцию, которая уже в окне (перезагрузка посреди страницы), не трогаем: никакого мигания
    if (section.getBoundingClientRect().top < innerHeight * 0.9) continue

    const blocks = [...section.querySelectorAll<HTMLElement>(':scope > .container > *')]
    const items = [...section.querySelectorAll<HTMLElement>(STAGGER)]
    const photos = [...section.querySelectorAll<HTMLElement>('[data-slot] img')]
    const counters = [...section.querySelectorAll<HTMLElement>('[data-count]')]

    utils.set([...blocks, ...items], { opacity: 0 })

    pending.set(section, () => {
      animate(blocks, { opacity: [0, 1], y: [40, 0], duration: 1100, delay: stagger(120), ease: EASE, onComplete: clearMotion })
      if (items.length) {
        animate(items, { opacity: [0, 1], y: [18, 0], duration: 900, delay: stagger(70, { start: 220 }), ease: EASE, onComplete: clearMotion })
      }
      if (photos.length) {
        animate(photos, { scale: [1.07, 1], duration: 1800, delay: 120, ease: 'outQuart', onComplete: clearMotion })
      }
      counters.forEach(countUp)
    })
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        pending.get(entry.target)?.()
        pending.delete(entry.target)
        io.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
  )
  pending.forEach((_, section) => io.observe(section))
}

// «5,0» и «15+»: число считается от нуля, формат (запятая, суффикс) сохраняется
function countUp(el: HTMLElement) {
  const raw = el.dataset.count ?? el.textContent ?? ''
  const match = raw.match(/[\d.,]+/)
  if (!match) return
  const decimals = (match[0].split(/[.,]/)[1] ?? '').length
  const target = Number(match[0].replace(',', '.'))
  const [before, after] = raw.split(match[0])
  const state = { v: 0 }
  animate(state, {
    v: target,
    duration: 1600,
    delay: 200,
    ease: 'outQuart',
    onUpdate: () => {
      el.textContent = `${before}${state.v.toFixed(decimals).replace('.', ',')}${after}`
    },
    onComplete: () => {
      el.textContent = raw
    },
  })
}
