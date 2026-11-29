import { animate, stagger, utils } from 'animejs'

/**
 * Движение страницы на anime.js: одинаково в Chrome и Firefox, только transform и opacity.
 * - открытие: wordmark, заголовок построчно, фото оседает (opening ниже), после загрузки шрифтов;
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
  '.team__list > li',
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
    opening(release)
    revealSections()
  })
})

const OPENED = 'medstar:opened'

/**
 * Открытие сайта: один раз за визит, около 1,3 с, без шторки и без задержки чтения.
 * Тайминги по taste-skill (motion.md, The hero's entrance):
 * буквы wordmark поднимаются из маски; строки h1 поднимаются из масок (700 мс, через 80 мс);
 * лид и кнопки проявляются на 12px (520 мс, через 60 мс), когда последняя строка на полпути;
 * фото оседает 1.05 → 1 за 1,1 с и не прячется; карандашная черта дорисовывается, подпись проявляется.
 */
function opening(release: () => void) {
  const hero = document.getElementById('top')
  let seen = false
  try {
    seen = sessionStorage.getItem(OPENED) === '1'
    sessionStorage.setItem(OPENED, '1')
  } catch {}
  // Повторный заход в этом визите или страница открыта не с первого экрана: всё сразу на месте
  if (!hero || seen || hero.getBoundingClientRect().bottom < 0) return release()

  const letters = document.querySelectorAll('.header .wm-ch')
  const navBits = document.querySelectorAll('.header__inner > :not(.brand)')
  const h1 = hero.querySelector('h1')
  const after = hero.querySelectorAll('[data-hero="text"] > :not(h1)')
  const photo = hero.querySelector('[data-hero="print"] img')
  const label = hero.querySelector('.print__label')
  const pencil = hero.querySelector('.print__pencil')

  const split = h1 ? splitLines(h1 as HTMLElement) : null
  const lines = split?.lines ?? []

  // Начальное состояние инлайном, затем снимаем CSS-класс: ни одного кадра со вспышкой
  utils.set(letters, { y: '110%' })
  utils.set(lines, { y: '105%' })
  utils.set([...navBits, ...after, label].filter(Boolean) as Element[], { opacity: 0 })
  if (pencil) utils.set(pencil, { scaleX: 0 })
  release()

  animate(letters, { y: ['110%', '0%'], duration: 700, delay: stagger(40), ease: EASE, onComplete: clearMotion })
  animate(navBits, { opacity: [0, 1], y: [-6, 0], duration: 520, delay: stagger(50, { start: 260 }), ease: EASE, onComplete: clearMotion })

  const gap = lines.length > 1 ? Math.min(80, 240 / (lines.length - 1)) : 0
  if (lines.length) {
    animate(lines, {
      y: ['105%', '0%'],
      duration: 700,
      delay: stagger(gap, { start: 120 }),
      ease: EASE,
      onComplete: () => split?.revert(), // h1 получает свою разметку обратно
    })
  }

  const afterStart = 120 + gap * Math.max(lines.length - 1, 0) + 350
  animate(after, { opacity: [0, 1], y: [12, 0], duration: 520, delay: stagger(60, { start: afterStart }), ease: EASE, onComplete: clearMotion })
  if (photo) animate(photo, { scale: [1.05, 1], duration: 1100, ease: 'outQuart', onComplete: clearMotion })
  if (pencil) animate(pencil, { scaleX: [0, 1], duration: 600, delay: afterStart, ease: 'inOutQuad', onComplete: clearMotion })
  if (label) animate(label, { opacity: [0, 1], duration: 520, delay: afterStart + 200, ease: EASE, onComplete: clearMotion })
}

/**
 * Режет заголовок на строки так, как он реально свёрстан, и прячет каждую в маску.
 * Своя функция вместо splitText из anime.js: та теряет неразрывный пробел («на Московской, 12»),
 * строки на время анимации ломаются иначе, и при возврате разметки заголовок дёргается.
 */
function splitLines(el: HTMLElement) {
  const original = [...el.childNodes]
  const text = el.textContent ?? ''
  const words = text.split(/ +/) // только обычные пробелы: неразрывные остаются внутри слова

  const probes = words.map((w) => {
    const span = document.createElement('span')
    span.style.display = 'inline-block'
    span.textContent = w
    return span
  })
  el.replaceChildren(...probes.flatMap((p, i) => (i ? [document.createTextNode(' '), p] : [p])))

  const rows: string[][] = []
  let top = Number.NaN
  for (const p of probes) {
    if (p.offsetTop !== top) {
      rows.push([])
      top = p.offsetTop
    }
    rows[rows.length - 1]!.push(p.textContent ?? '')
  }

  const lines = rows.map((row) => {
    const mask = document.createElement('span')
    mask.style.cssText = 'display:block;overflow:clip'
    const line = document.createElement('span')
    line.style.display = 'block'
    line.textContent = row.join(' ')
    mask.append(line)
    return { mask, line }
  })
  el.replaceChildren(...lines.map((l) => l.mask))

  return { lines: lines.map((l) => l.line), revert: () => el.replaceChildren(...original) }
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
